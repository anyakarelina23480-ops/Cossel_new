import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  findAll(): Promise<Category[]> {
    return this.categoriesRepository.find({ order: { id: 'ASC' } });
  }

  findOneOrNull(id: number): Promise<Category | null> {
    return this.categoriesRepository.findOneBy({ id });
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.findOneOrNull(id);

    if (!category) {
      throw new NotFoundException(`Категория с id ${id} не найдена`);
    }

    return category;
  }

  async create(dto: CreateCategoryDto): Promise<Category> {

    const duplicate = await this.categoriesRepository
      .createQueryBuilder('category')
      .where('LOWER(category.name) = LOWER(:name)', { name: dto.name })
      .getExists();

    if (duplicate) {
      throw new BadRequestException(
        `Категория «${dto.name}» уже существует`,
      );
    }

    const category = this.categoriesRepository.create({
      name: dto.name,
      group: dto.group,
    });

    return this.categoriesRepository.save(category);
  }
}