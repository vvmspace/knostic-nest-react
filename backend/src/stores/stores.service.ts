import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CreateStoreDto } from './dto/create-store.dto';
import { UpdateStoreDto } from './dto/update-store.dto';
import { Store } from './entities/store.entity';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store)
    private storesRepository: Repository<Store>,
  ) { }

  create(createStoreDto: CreateStoreDto) {
    const store = this.storesRepository.create(createStoreDto);
    return this.storesRepository.save(store);
  }

  findAll() {
    return this.storesRepository.find({ relations: ['products'] });
  }

  async findOne(id: string) {
    const store = await this.storesRepository.findOne({
      where: { id },
      relations: ['products'],
    });
    if (!store) {
      throw new NotFoundException(`Store with ID ${id} not found`);
    }
    return store;
  }

  async getInventoryValue(id: string) {
    const store = await this.findOne(id);
    const totalValue = store.products.reduce((sum, product) => {
      return sum + (Number(product.price) * Number(product.quantity));
    }, 0);

    return {
      storeId: id,
      totalInventoryValue: totalValue,
      currency: 'USD'
    };
  }
  async update(id: string, updateStoreDto: UpdateStoreDto) {
    const store = await this.findOne(id);
    this.storesRepository.merge(store, updateStoreDto);
    return this.storesRepository.save(store);
  }

  async findByIds(ids: string[]) {
    return this.storesRepository.findBy({ id: In(ids) });
  }

  async remove(id: string) {
    const store = await this.findOne(id);
    return this.storesRepository.remove(store);
  }
}
