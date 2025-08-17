import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Conversions } from 'src/entities/conversions.entity';
import { ConversionsService } from './conversions.service';
import { ConversionsController } from './conversions.controller';
import { ExchangeRatesModule } from 'src/exchange-rates/exchange-rates.module';
import { UserModule } from 'src/user/user.module';

@Module({
    imports: [TypeOrmModule.forFeature([Conversions]),ExchangeRatesModule,UserModule],
    providers: [ConversionsService],
    controllers: [ConversionsController],
    exports: [ConversionsService]
})
export class ConversionsModule {}
