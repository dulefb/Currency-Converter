import { Body, Controller, Get, Param, Post, UseGuards, Request, Req } from '@nestjs/common';
import { ConversionsService } from './conversions.service';
import { CreateConversionDTO } from './dto/createConversionDTO';
import { GetUserDTO } from 'src/user/dto/getUserDTO';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';

@Controller('conversions')
export class ConversionsController {

    constructor(private conversionsService: ConversionsService) {
        
    }

    @Get('get-all')
    @UseGuards(JwtAuthGuard)
    public async getAll(){
        return this.conversionsService.getAllConversions();
    }

    @Post('create')
    @UseGuards(JwtAuthGuard)
    public async createConversion(@Body() conversion: CreateConversionDTO){
        return await this.conversionsService.createConversion(conversion);
    }

    @Get('get-from-user/id')
    @UseGuards(JwtAuthGuard)
    public async getConversionFromUserById(@Request() req/*,@Param('id') userId:number*/){
        return await this.conversionsService.getConversionsFromUserById(req.user.id);
    }

    @Get('get-from-user/')
    @UseGuards(JwtAuthGuard)
    public async getConversionFromUser(@Request() req,user:GetUserDTO){
        return await this.conversionsService.getConversionsFromUser(user);
    }
}
