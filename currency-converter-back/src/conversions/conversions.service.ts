import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Conversions } from 'src/entities/conversions.entity';
import { Currencies } from 'src/entities/currencies.entity';
import { ExchangeRates } from 'src/entities/exchangerates.entity';
import { User } from 'src/entities/user.entity';
import { In, Repository } from 'typeorm';
import { CreateConversionDTO } from './dto/createConversionDTO';
import { CreateUserDTO } from 'src/user/dto/createUserDTO';
import { UpdateUserDTO } from 'src/user/dto/updateUserDTO';
import { GetRatesDTO } from 'src/exchange-rates/dto/getRatesDTO';
import { UserService } from 'src/user/user.service';
import { ExchangeRatesService } from 'src/exchange-rates/exchange-rates.service';

@Injectable()
export class ConversionsService {

    constructor(
        @InjectRepository(Conversions) private readonly repoConversion: Repository<Conversions>,
        private userService: UserService,
        private ratesService: ExchangeRatesService
    ){

    }

    public async createConversion(conversion: CreateConversionDTO){
        return 'hello';
    }
}
