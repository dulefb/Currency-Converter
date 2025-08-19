import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ConversionsService } from './conversions.service';
import { CreateConversionDTO } from './dto/createConversionDTO';
import { GetUserDTO } from 'src/user/dto/getUserDTO';

@Controller('conversions')
export class ConversionsController {

    constructor(private conversionsService: ConversionsService) {
        
    }

    @Get('get-all')
    public async getAll(){
        return this.conversionsService.getAllConversions();
    }

    @Post('create')
    public async createConversion(@Body() conversion: CreateConversionDTO){
        return await this.conversionsService.createConversion(conversion);
    }

    @Get('get-from-user/:id')
    public async getConversionFromUserById(@Param('id') userId:number){
        return await this.conversionsService.getConversionsFromUserById(userId);
    }

    @Get('get-from-user/')
    public async getConversionFromUser(user:GetUserDTO){
        return await this.conversionsService.getConversionsFromUser(user);
    }
}
