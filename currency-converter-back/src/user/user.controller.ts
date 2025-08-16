import { Body, Controller, Get, Param, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO } from './dto/createUserDTO';
import { CheckUserDTO } from './dto/checkUserDTO';

@Controller('user')
export class UserController {

    constructor(private userService: UserService){

    }

    @Get()
    public async getAllUsers(){
        return await this.userService.getAll();
    }

    @Post()
    @UsePipes(new ValidationPipe())
    public async postUser(@Body() user:CreateUserDTO){

        return await this.userService.createUser(user);
    }

    @Get(':id')
    public async getUserByID(@Param('id') id:number){
        return await this.userService.getUserByID(id);
    }

    @Get('email/:email')
    public async getUserByEmail(@Param('email') email:string){
        return await this.userService.getUserByEmail(email);
    }

    @Get()
    @UsePipes(new ValidationPipe())
    public async checkUserCredentials(@Body() user:CheckUserDTO){
        return await this.userService.checkUser(user.email,user.password);
    }
}
