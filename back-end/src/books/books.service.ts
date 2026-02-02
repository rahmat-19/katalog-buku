import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, ILike, Between, FindOptionsWhere, In } from 'typeorm';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookSearchResult } from './interfaces/book.interface';
import { FilterOperator, FilterSuffix, paginate, Paginated, PaginateQuery } from 'nestjs-paginate';

@Injectable()
export class BooksService {
    constructor(
        @InjectRepository(Book)
        private booksRepository: Repository<Book>,
    ) { }

    async create(createBookDto: CreateBookDto): Promise<Book> {
        // Check if ISBN already exists
        const book = this.booksRepository.create({
            ...createBookDto,
        });

        return await this.booksRepository.save(book);
    }

    async getPopularBooks(): Promise<Book[]> {
        return await this.booksRepository
            .createQueryBuilder('book')
            .andWhere('book.rating > 0') // Hanya buku yang punya rating
            .orderBy('book.rating', 'DESC') // Sort by rating tertinggi
            .limit(7)
            .getMany();
    }

    async getBooksGroupedByAuthor(): Promise<any[]> {
        const result = await this.booksRepository
            .createQueryBuilder('book')
            .select('book.author', 'author')
            .addSelect('COUNT(book.id)', 'book_count')
            .where('book.author IS NOT NULL')
            .andWhere('book.deleted_at IS NULL')
            .groupBy('book.author')
            .orderBy('book_count', 'DESC')
            .limit(7) // ⭐ TAMBAH INI: limit 7 author
            .getRawMany();

        return result;
    }

    async findAll(query: PaginateQuery): Promise<Paginated<Book>> {
        return paginate(query, this.booksRepository, {
            sortableColumns: ['id', 'title', 'author', 'created_at'],
            nullSort: 'last',
            defaultSortBy: [['created_at', 'DESC']],
            searchableColumns: ['title', 'author', 'description'],
            filterableColumns: {
                name: [FilterOperator.EQ, FilterSuffix.NOT],
            },
        })
    }

    async findOne(id: string): Promise<Book> {
        const book = await this.booksRepository.findOne({
            where: { id },
        });

        if (!book) {
            throw new NotFoundException(`Buku dengan ID ${id} tidak ditemukan`);
        }

        return book;
    }


    async update(id: string, updateBookDto: UpdateBookDto): Promise<Book> {
        const book = await this.findOne(id);

        Object.assign(book, updateBookDto);
        return await this.booksRepository.save(book);
    }


    async remove(id: string): Promise<void> {
        const result = await this.booksRepository.delete(id);

        if (result.affected === 0) {
            throw new NotFoundException(`Buku dengan ID ${id} tidak ditemukan`);
        }
    }
}