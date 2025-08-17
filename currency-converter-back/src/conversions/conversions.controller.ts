import { Body, Controller, Get, Post } from '@nestjs/common';
import { ConversionsService } from './conversions.service';
import { CreateConversionDTO } from './dto/createConversionDTO';

@Controller('conversions')
export class ConversionsController {

    constructor(private conversionsService: ConversionsService) {
        
    }

    @Get('get-all-conversions')
    public async getAll(){
        return "Wello Horld";
    }

    @Post('create-conversion')
    public async createConversion(@Body() conversion: CreateConversionDTO){
        return await this.conversionsService.createConversion(conversion);
    }
}
