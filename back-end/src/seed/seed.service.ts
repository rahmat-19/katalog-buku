import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../books/entities/book.entity';
import { log } from 'console';

@Injectable()
export class SeedService implements OnModuleInit {
    constructor(
        @InjectRepository(Book)
        private booksRepository: Repository<Book>,
    ) { }

    async onModuleInit() {
        await this.seedBooks();
    }

    async seedBooks() {
        const count = await this.booksRepository.count();

        if (count === 0) {
            const books = [
                {
                    title: 'Pemrograman JavaScript Modern',
                    author: 'John Doe',
                    publication_year: 2023,
                    description: 'Buku pemrograman JavaScript untuk pemula hingga mahir',
                    category: 'Teknologi',
                    page_count: 350,
                },
                {
                    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
                    author: 'Robert C. Martin',
                    publication_year: 2008,
                    description: 'Panduan menulis kode yang bersih dan mudah dipelihara',
                    category: 'Teknologi',
                    page_count: 464,
                },
                {
                    title: 'Laskar Pelangi',
                    author: 'Andrea Hirata',
                    publication_year: 2005,
                    description: 'Novel tentang perjuangan anak-anak di Belitung',
                    category: 'Fiksi',
                    page_count: 529,
                    language: 'Indonesia',
                },
            ];

            await this.booksRepository.save(books);
            console.log('✅ Sample books seeded successfully');
        }
    }
}