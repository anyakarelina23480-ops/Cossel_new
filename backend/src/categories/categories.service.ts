import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Category } from './category.entity';
import { seedCategories } from './categories.seed';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  private categories: Category[] = [...seedCategories];

  findAll(): Category[] {
    return this.categories;
  }

  findOne(id: number): Category {
    const category = this.categories.find((item) => item.id === id);

    if (!category) {
      throw new NotFoundException(`Категория с id ${id} не найдена`);
    }

    return category;
  }

  exists(id: number): boolean {
    return this.categories.some((item) => item.id === id);
  }

  create(dto: CreateCategoryDto): Category {
    const duplicate = this.categories.some(
      (item) => item.name.toLowerCase() === dto.name.toLowerCase(),
    );

    if (duplicate) {
      throw new BadRequestException(
        `Категория «${dto.name}» уже существует`,
      );
    }

    const nextId =
      this.categories.reduce((max, item) => Math.max(max, item.id), 0) + 1;

    const category: Category = {
      id: nextId,
      name: dto.name,
      group: dto.group,
    };

    this.categories.push(category);
    return category;
  }
}