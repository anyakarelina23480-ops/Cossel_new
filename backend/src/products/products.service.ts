import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CategoriesService } from '../categories/categories.service';
import { FEATURES_BY_GROUP } from '../categories/features';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import type { Product } from './product.entity';
import { seedProducts } from './products.seed';

export type ProductView = Product & { category: string };

@Injectable()
export class ProductsService {

  private products: Product[] = seedProducts.map((item) => ({ ...item }));

  constructor(private readonly categoriesService: CategoriesService) {}

  findAll(): ProductView[] {
    return this.products.map((item) => this.toView(item));
  }

  findOne(id: number): ProductView {
    return this.toView(this.getOrThrow(id));
  }

  create(dto: CreateProductDto): ProductView {
    this.assertValidReferences(dto.categoryId, dto.type);

    const product: Product = {
      id: this.nextId(),
      name: dto.name,
      brand: dto.brand,
      categoryId: dto.categoryId,
      image: dto.image,
      type: dto.type,
      ingredients: dto.ingredients,
      description: dto.description,
    };

    this.products.push(product);
    return this.toView(product);
  }

  update(id: number, dto: UpdateProductDto): ProductView {
    const product = this.getOrThrow(id);


    this.assertValidReferences(
      dto.categoryId ?? product.categoryId,
      dto.type ?? product.type,
    );

    const changes = Object.fromEntries(
      Object.entries(dto).filter(([, value]) => value !== undefined),
    );
    Object.assign(product, changes);

    return this.toView(product);
  }

  remove(id: number): void {
    const index = this.products.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`Товар с id ${id} не найден`);
    }

    this.products.splice(index, 1);
  }

  private getOrThrow(id: number): Product {
    const product = this.products.find((item) => item.id === id);

    if (!product) {
      throw new NotFoundException(`Товар с id ${id} не найден`);
    }

    return product;
  }

  private nextId(): number {
    return this.products.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  }

  private toView(product: Product): ProductView {
    const category = this.categoriesService.findOne(product.categoryId);
    return { ...product, category: category.name };
  }

  private assertValidReferences(categoryId: number, type: string[]): void {
    if (!this.categoriesService.exists(categoryId)) {
      throw new BadRequestException(`Категория с id ${categoryId} не существует`);
    }

    const category = this.categoriesService.findOne(categoryId);
    const allowed = FEATURES_BY_GROUP[category.group];
    const invalid = type.filter((item) => !allowed.includes(item));

    if (invalid.length > 0) {
      throw new BadRequestException(
        `Недопустимые особенности для категории «${category.name}»: ${invalid.join(', ')}`,
      );
    }
  }
}