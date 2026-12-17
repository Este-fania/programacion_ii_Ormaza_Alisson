import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Category } from './category.entity';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  static generarSlug(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async create(dto: CreateCategoryDto): Promise<Category> {
    const name = dto.name.trim();
    const slug = dto.slug?.trim() || CategoriesService.generarSlug(name);

    const existente = await this.categoryRepository.findOne({
      where: [{ name }, { slug }],
    });
    if (existente) {
      throw new ConflictException(
        existente.slug === slug
          ? `Ya existe una categoría con el slug "${slug}"`
          : `Ya existe una categoría llamada "${name}"`,
      );
    }

    const category = this.categoryRepository.create({
      name,
      slug,
      description: dto.description?.trim() ?? '',
      isActive: dto.isActive ?? true,
    });
    return this.categoryRepository.save(category);
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`No existe una categoría con el id ${id}`);
    }
    return category;
  }

  async findBySlug(slug: string): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { slug } });
    if (!category) {
      throw new NotFoundException(`No existe una categoría con el slug "${slug}"`);
    }
    return category;
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);

    if (dto.name !== undefined) {
      const name = dto.name.trim();
      const existente = await this.categoryRepository.findOne({
        where: { name, id: Not(id) },
      });
      if (existente) {
        throw new ConflictException(`Ya existe una categoría llamada "${name}"`);
      }
      category.name = name;
      if (dto.slug === undefined) {
        category.slug = CategoriesService.generarSlug(name);
      }
    }

    if (dto.slug !== undefined) {
      const slug = dto.slug.trim();
      const existente = await this.categoryRepository.findOne({
        where: { slug, id: Not(id) },
      });
      if (existente) {
        throw new ConflictException(`Ya existe una categoría con el slug "${slug}"`);
      }
      category.slug = slug;
    }

    if (dto.description !== undefined) {
      category.description = dto.description.trim();
    }
    if (dto.isActive !== undefined) {
      category.isActive = dto.isActive;
    }

    return this.categoryRepository.save(category);
  }

  async remove(id: string): Promise<void> {
    const category = await this.findOne(id);
    await this.categoryRepository.remove(category);
  }
}
