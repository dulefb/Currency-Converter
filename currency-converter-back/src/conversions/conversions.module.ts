import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Conversions } from 'src/entities/conversions.entity';
import { ConversionsService } from './conversions.service';
import { ConversionsController } from './conversions.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Conversions])],
    providers: [ConversionsService],
    controllers: [ConversionsController],
    exports: []
})
export class ConversionsModule {}
