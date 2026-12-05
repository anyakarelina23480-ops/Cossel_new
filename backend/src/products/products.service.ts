import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CategoriesService } from '../categories/categories.service';
import { Category } from '../categories/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Feature } from './feature.entity';
import { Product } from './product.entity';

export interface ProductView {
  id: number;
  name: string;
  brand: string;
  categoryId: number;
  category: string;
  image: string;
  type: string[];
  ingredients: string;
  description: string;
}

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    @InjectRepository(Feature)
    private readonly featuresRepository: Repository<Feature>,
    private readonly categoriesService: CategoriesService,
  ) {}

  async findAll(): Promise<ProductView[]> {
    const products = await this.productsRepository.find({
      relations: { category: true, features: true },
      order: { id: 'ASC', features: { id: 'ASC' } },
    });

    return products.map((item) => this.toView(item));
  }

  async findOne(id: number): Promise<ProductView> {
    return this.toView(await this.getOrThrow(id));
  }

  async create(dto: CreateProductDto): Promise<ProductView> {
    const { category, features } = await this.resolveReferences(
      dto.categoryId,
      dto.type,
    );

    const product = this.productsRepository.create({
      name: dto.name,
      brand: dto.brand,
      image: dto.image,
      ingredients: dto.ingredients,
      description: dto.description,
      categoryId: category.id,
      category,
      features,
    });

    return this.toView(await this.productsRepository.save(product));
  }

  async update(id: number, dto: UpdateProductDto): Promise<ProductView> {
    const product = await this.getOrThrow(id);
    const { categoryId, type, ...fields } = dto;

    const { category, features } = await this.resolveReferences(
      categoryId ?? product.category.id,
      type ?? product.features.map((item) => item.name),
    );

    Object.assign(
      product,
      Object.fromEntries(
        Object.entries(fields).filter(([, value]) => value !== undefined),
      ),
      { category, categoryId: category.id, features },
    );

    return this.toView(await this.productsRepository.save(product));
  }

  async remove(id: number): Promise<void> {
    const result = await this.productsRepository.delete(id);

    if (!result.affected) {
      throw new NotFoundException(`Товар с id ${id} не найден`);
    }
  }

  private async getOrThrow(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({
      where: { id },
      relations: { category: true, features: true },
      order: { features: { id: 'ASC' } },
    });

    if (!product) {
      throw new NotFoundException(`Товар с id ${id} не найден`);
    }

    return product;
  }

  private async resolveReferences(
    categoryId: number,
    featureNames: string[],
  ): Promise<{ category: Category; features: Feature[] }> {
    const category = await this.categoriesService.findOneOrNull(categoryId);

    if (!category) {
      throw new BadRequestException(`Категория с id ${categoryId} не существует`);
    }

    const names = [...new Set(featureNames)];
    const features = await this.featuresRepository.find({
      where: { group: category.group, name: In(names) },
    });

    const found = new Set(features.map((item) => item.name));
    const invalid = names.filter((name) => !found.has(name));

    if (invalid.length > 0) {
      throw new BadRequestException(
        `Недопустимые особенности для категории «${category.name}»: ${invalid.join(', ')}`,
      );
    }

    return { category, features };
  }

  private toView(product: Product): ProductView {
    return {
      id: product.id,
      name: product.name,
      brand: product.brand,
      categoryId: product.category.id,
      category: product.category.name,
      image: product.image,
      type: [...product.features]
        .sort((a, b) => a.id - b.id)
        .map((item) => item.name),
      ingredients: product.ingredients,
      description: product.description,
    };
  }
}