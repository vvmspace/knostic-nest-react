import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Store {
    @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'The unique identifier of the store' })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({ example: 'Downtown Electronics', description: 'The name of the store' })
    @Column()
    name: string;

    @ApiProperty({ example: '123 Main St, Cityville', description: 'The address of the store' })
    @Column()
    address: string;

    @ManyToMany(() => Product, (product) => product.stores)
    products: Product[];
}
