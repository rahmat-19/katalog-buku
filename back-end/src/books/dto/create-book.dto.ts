import { IsString, IsNotEmpty, IsOptional, IsInt, IsEnum, Min, Max, IsArray, IsUrl, IsISBN } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookDto {
    @ApiProperty({ example: 'Pemrograman JavaScript Modern' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'John Doe', required: false })
    @IsString()
    @IsOptional()
    author?: string;

    @ApiProperty({ example: 2023, required: false })
    @IsInt()
    @Min(1000)
    @Max(new Date().getFullYear() + 1)
    @IsOptional()
    publication_year?: number;

    @ApiProperty({ example: 'Buku pemrograman JavaScript untuk pemula', required: false })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({ example: 'Teknologi' })
    @IsString()
    @IsNotEmpty()
    category?: string;

    @ApiProperty({ example: 'https://example.com/cover.jpg', required: false })
    @IsUrl()
    @IsOptional()
    cover_image?: string;


    @ApiProperty({ example: 350, required: false })
    @IsInt()
    @Min(1)
    @IsOptional()
    page_count?: number;

    @ApiProperty({ example: 350, required: false })
    @IsInt()
    @Min(1)
    @Max(5)
    @IsOptional()
    rating?: number;

}