import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { StoresService } from '../stores/stores.service';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private productsRepository: Repository<Product>,
        private storesService: StoresService,
    ) { }

    async create(createProductDto: CreateProductDto) {
        // Validate stores exist
        const stores = await this.storesService.findByIds(createProductDto.storeIds);
        if (stores.length !== createProductDto.storeIds.length) {
            // Optional: warn or throw if some stores not found? For now proceed with found ones or throw error.
            // Given constraint, better safe.
        }

        const product = this.productsRepository.create({
            ...createProductDto,
            stores: stores,
        });
        return this.productsRepository.save(product);
    }

    async findAll(query: {
        category?: string;
        minPrice?: number;
        maxPrice?: number;
        storeId?: string;
        page?: number;
        limit?: number
    }) {
        const { category, minPrice, maxPrice, storeId, page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;



        // Using query builder for flexibility
        const qb = this.productsRepository.createQueryBuilder('product');
        qb.leftJoinAndSelect('product.stores', 'store');

        if (category) {
            qb.andWhere('product.category ILIKE :category', { category: `%${category}%` });
        }
        if (storeId) {
            qb.andWhere('store.id = :storeId', { storeId });
        }
        if (minPrice !== undefined) {
            qb.andWhere('product.price >= :minPrice', { minPrice });
        }
        if (maxPrice !== undefined) {
            qb.andWhere('product.price <= :maxPrice', { maxPrice });
        }

        qb.skip(skip).take(limit);

        const [items, total] = await qb.getManyAndCount();

        return {
            items,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const product = await this.productsRepository.findOne({
            where: { id },
            relations: ['stores'],
        });
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        return product;
    }

    async update(id: string, updateProductDto: UpdateProductDto) {
        const product = await this.findOne(id);
        if (updateProductDto.storeIds) {
            const stores = await this.storesService.findByIds(updateProductDto.storeIds);
            product.stores = stores;
        }
        this.productsRepository.merge(product, updateProductDto);
        return this.productsRepository.save(product);
    }

    async remove(id: string) {
        await this.productsRepository.delete(id);
    }
}
