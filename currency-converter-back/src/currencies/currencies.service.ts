import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Currencies } from 'src/entities/currencies.entity';
import { DeleteResult, Repository } from 'typeorm';
import { CreateCurrencyDTO } from './dto/createCurrencyDTO';
import { MessageBody } from 'src/auth/dto/messageBodyDTO';

@Injectable()
export class CurrenciesService {

    constructor(@InjectRepository(Currencies) private readonly repo: Repository<Currencies>){

    }

    public async getAll(){
        const allCurrencies = await this.repo.find();
        if(!allCurrencies){
            return new MessageBody('Currencies not found...',false,HttpStatus.NOT_FOUND,null);
        }

        return new MessageBody('Currencies found successfully',true,HttpStatus.ACCEPTED,allCurrencies);
    }

    // //may not be needed, if upsert does all...
    // public async addCurrency(currency: CreateCurrencyDTO){
    //
    // }

    public async updateCurrencies(currencies:CreateCurrencyDTO[]){
        const response = await this.repo.upsert(currencies,['code']);
        return response;
    }

    public async getCurrencyByCode(code: string){
        const response = await this.repo.findOneBy({code: code});
        if(!response)
            throw new HttpException('Currency not found.', HttpStatus.BAD_REQUEST);

        return response;
    }

    public async getCurrencyByID(id: number){
        const response = await this.repo.findOneBy({id: id});
        if(!response)
            throw new HttpException('Currency not found.', HttpStatus.BAD_REQUEST);

        return response;
    }

    public async deleteCurrency(id?: number, code?: string){
        let response: DeleteResult;

        if(id){
            response = await this.repo.delete({id:id});
        }

        if(code){
            response = await this.repo.delete({code:code});
        }

        if(response.affected!==1){
            throw new HttpException('A problem occured...',HttpStatus.SERVICE_UNAVAILABLE);
        }

        return true;
    }
}
