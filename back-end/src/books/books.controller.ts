import {
    Controller, Get, Post, Body, Patch, Param, Delete,
    Query, HttpCode, HttpStatus, UseInterceptors,
    ClassSerializerInterceptor
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book } from './entities/book.entity';
import { Paginate, Paginated, PaginateQuery } from 'nestjs-paginate';

@ApiTags('books')
@Controller('books')
@UseInterceptors(ClassSerializerInterceptor)
export class BooksController {
    constructor(private readonly booksService: BooksService) { }

    @Post()
    @ApiOperation({ summary: 'Tambah buku baru' })
    @ApiResponse({ status: 201, description: 'Buku berhasil ditambahkan', type: Book })
    @ApiResponse({ status: 400, description: 'Data tidak valid atau ISBN sudah ada' })
    async create(@Body() createBookDto: CreateBookDto): Promise<Book> {
        return await this.booksService.create(createBookDto);
    }

    @Get()
    @ApiOperation({ summary: 'Cari dan dapatkan daftar buku' })
    async findAll(@Paginate() query: PaginateQuery): Promise<Paginated<Book>> {
        return await this.booksService.findAll(query);
    }


    @Get(':id')
    @ApiOperation({ summary: 'Dapatkan buku berdasarkan ID' })
    @ApiParam({ name: 'id', description: 'ID buku' })
    @ApiResponse({ status: 200, description: 'Buku ditemukan', type: Book })
    @ApiResponse({ status: 404, description: 'Buku tidak ditemukan' })
    async findOne(@Param('id') id: string): Promise<Book> {
        return await this.booksService.findOne(id);
    }


    @Patch(':id')
    @ApiOperation({ summary: 'Update buku' })
    @ApiParam({ name: 'id', description: 'ID buku' })
    @ApiResponse({ status: 200, description: 'Buku berhasil diupdate', type: Book })
    @ApiResponse({ status: 404, description: 'Buku tidak ditemukan' })
    async update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto): Promise<Book> {
        return await this.booksService.update(id, updateBookDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Hapus buku (soft delete)' })
    @ApiParam({ name: 'id', description: 'ID buku' })
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id') id: string): Promise<void> {
        return await this.booksService.remove(id);
    }

    @Get('authors/grouped')
    @ApiOperation({
        summary: 'Get top 7 authors with book count',
        description: 'Returns top 7 authors based on number of books they have'
    })
    @ApiResponse({
        status: 200,
        description: 'Returns array of authors with book count',
        schema: {
            example: [
                { author: 'Andrea Hirata', book_count: '5' },
                { author: 'John Doe', book_count: '3' },
                { author: 'Robert C. Martin', book_count: '2' }
            ]
        }
    })
    async getBooksGroupedByAuthor() {
        return await this.booksService.getBooksGroupedByAuthor();
    }

    @Get('rate/popular')
    async getPopularBooks() {
        return await this.booksService.getPopularBooks();
    }

}