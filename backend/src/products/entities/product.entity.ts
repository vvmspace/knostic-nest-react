import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Store } from '../../stores/entities/store.entity';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Product {
    @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'The unique identifier of the product' })
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty({ example: 'Smartphone X', description: 'The name of the product' })
    @Column()
    name: string;

    @ApiProperty({ example: 'Electronics', description: 'The category of the product' })
    @Column()
    category: string;

    @ApiProperty({ example: 999.99, description: 'The price of the product' })
    @Column('decimal', { precision: 10, scale: 2 })
    price: number;

    @ApiProperty({ example: 50, description: 'The quantity in stock' })
    @Column('int')
    quantity: number;

    @ManyToMany(() => Store, (store) => store.products)
    @JoinTable({ name: 'store_products' }) // Optional: explicit name
    stores: Store[];
}
