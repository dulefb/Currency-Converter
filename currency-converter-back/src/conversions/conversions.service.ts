import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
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
import { CheckUserDTO } from 'src/user/dto/checkUserDTO';
import { GetUserDTO } from 'src/user/dto/getUserDTO';

@Injectable()
export class ConversionsService {

    constructor(
        @InjectRepository(Conversions) private readonly repoConversion: Repository<Conversions>,
        private userService: UserService,
        private ratesService: ExchangeRatesService
    ){

    }

    public async createConversion(conversion: CreateConversionDTO){
        try{
            const rates = await this.ratesService.getRatesWithBaseCurrency(conversion.from_currency);
            if(!conversion.rate_used){
                const todaysRate = rates.find((value)=>value.target===conversion.to_currency).rate;
                conversion.rate_used = todaysRate;
                conversion.converted = conversion.amount * todaysRate;
            }
            else{
                conversion.converted = conversion.amount * conversion.rate_used;
            }

            return await this.repoConversion.save(conversion);
        }
        catch(err){
            throw new HttpException('A problem occured...',HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public async getConversionsFromUser(user: GetUserDTO){
        try{
            //Implement if needed
        }
        catch(err){
            throw new HttpException('A problem occured...',HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public async getConversionsFromUserById(userId: number){
        const response = await this.repoConversion
                            .createQueryBuilder('conversions')
                            .innerJoinAndSelect('conversions.user','user')
                            .where('user.id = :userId',{ userId })
                            .getMany();
                            
        return response;
    }

    public async getAllConversions(){
        try{
            return await this.repoConversion.find();
        }
        catch(err){
            throw new HttpException('A problem occured...',HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
