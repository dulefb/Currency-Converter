import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Conversions } from 'src/entities/conversions.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ConversionsService {

    constructor(@InjectRepository(Conversions) private readonly repo: Repository<Conversions>){

    }

    
}
