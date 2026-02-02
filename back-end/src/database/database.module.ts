import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { DataSourceOptions } from 'typeorm';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService): Promise<DataSourceOptions> => ({
                type: 'postgres',
                host: configService.get<string>('DB_HOST', 'localhost'),
                port: configService.get<number>('DB_PORT', 5432),
                username: configService.get<string>('DB_USERNAME', 'postgres'),
                password: configService.get<string>('DB_PASSWORD', 'password'),
                database: configService.get<string>('DB_DATABASE', 'library_catalog'),
                entities: [__dirname + '/../**/*.entity{.ts,.js}'],
                synchronize: configService.get<string>('NODE_ENV') === 'development' ||
                    configService.get<string>('DB_SYNCHRONIZE') === 'true',
                logging: configService.get<string>('NODE_ENV') === 'development',
                ssl: configService.get<string>('NODE_ENV') === 'production'
                    ? { rejectUnauthorized: false }
                    : false,
            }),
            inject: [ConfigService],
        }),
    ],
})
export class DatabaseModule { }