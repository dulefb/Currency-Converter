import { Controller, Get } from '@nestjs/common';
import { CurrenciesService } from './currencies.service';

@Controller('currencies')
export class CurrenciesController {

    constructor(private currService:CurrenciesService){

    }

    @Get('get-all-currencies')
    public async getAllCurrencies(){
        return await this.currService.getAll();
    }
}
