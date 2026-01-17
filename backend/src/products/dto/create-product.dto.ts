import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, Min, IsUUID, IsArray } from 'class-validator';

export class CreateProductDto {
    @ApiProperty({ example: 'Smartphone X', description: 'The name of the product' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'Electronics', description: 'The category of the product' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiProperty({ example: 999.99, description: 'The price of the product' })
    @IsNumber()
    @Min(0)
    price: number;

    @ApiProperty({ example: 50, description: 'The quantity in stock' })
    @IsNumber()
    @Min(0)
    quantity: number;

    @ApiProperty({ example: ['123e4567-e89b-12d3...'], description: 'The IDs of the stores' })
    @IsUUID('all', { each: true })
    @IsNotEmpty()
    storeIds: string[];
}
