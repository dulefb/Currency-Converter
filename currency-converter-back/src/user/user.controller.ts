import { Body, Controller, Delete, Get, Param, Post, Put, Query, UsePipes, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO } from './dto/createUserDTO';
import { CheckUserDTO } from './dto/checkUserDTO';
import { UpdateUserDTO } from './dto/updateUserDTO';

@Controller('user')
export class UserController {

    constructor(private userService: UserService){

    }

    @Get('get-all-users')
    public async getAllUsers(){
        return await this.userService.getAll();
    }

    @Post('create-user')
    @UsePipes(new ValidationPipe())
    public async postUser(@Body() user:CreateUserDTO){

        return await this.userService.createUser(user);
    }

    @Get('id/:id')
    public async getUserByID(@Param('id') id:string){
        return await this.userService.getUserByID(parseInt(id));
    }

    @Get('email/:email')
    @UsePipes(new ValidationPipe())
    public async getUserByEmail(@Param('email') email:string){
        return await this.userService.getUserByEmail(email);
    }

    @Get('check')
    @UsePipes(new ValidationPipe())
    public async checkUserCredentials(@Body() user:CheckUserDTO){
        return await this.userService.checkUser(user.email,user.password);
    }

    @Delete('delete-user/:id')
    public async deleteUserByID(@Param('id') id:string){
        return await this.userService.deleteUserByID(parseInt(id));
    }

    @Put('update-user')
    @UsePipes(new ValidationPipe())
    public async updateUser(@Body() user:UpdateUserDTO){
        return await this.userService.updateUser(user);
    }
}
