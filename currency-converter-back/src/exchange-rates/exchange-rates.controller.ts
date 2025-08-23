import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ExchangeRatesService } from './exchange-rates.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';

@Controller('exchange-rates')
export class ExchangeRatesController {

    constructor(private exchangeRatesService: ExchangeRatesService){
        
    }

    @Get()
    async getHelloWorld(){
        return "Hello World!";
    }

    @Get('todays-rates')
    async getRates(){
        return this.exchangeRatesService.getRatesFromToday();
    }

    @Get('convert/:from/:to/:amount')
    async convertCurrency(@Param('from') from:string, @Param('to') to:string, @Param('amount') amount:number){
        return this.exchangeRatesService.convertRates(from,to,amount);
    }

    @Get('specific-date/:date')
    async getCurrencyFromSpecificDate(@Param('date') date:string){
        //Format slanja datuma je 'yyyy-mm-dd'!
        return this.exchangeRatesService.specificDateCurrency(date);
    }
    
    @Get('base-currency/:code')
    async getRatesWithBaseCurrency(@Param('code') code:string){
        return this.exchangeRatesService.getRatesWithBaseCurrency(code);
    }
}
