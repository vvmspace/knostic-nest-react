import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateStoreDto {
    @ApiProperty({ example: 'Downtown Electronics', description: 'The name of the store' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: '123 Main St, Cityville', description: 'The address of the store' })
    @IsString()
    @IsNotEmpty()
    address: string;
}
