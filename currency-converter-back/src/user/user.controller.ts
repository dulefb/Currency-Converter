import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO } from './dto/createUserDTO';
import { CheckUserDTO } from './dto/checkUserDTO';
import { UpdateUserDTO } from './dto/updateUserDTO';
import { AuthUserDTO } from 'src/auth/dto/authUserDTO';
import { AuthGuard } from '@nestjs/passport';
import { LocalGuard } from 'src/auth/guards/local.guard';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { AuthService } from 'src/auth/auth.service';

@Controller('user')
export class UserController {

    constructor(private userService: UserService){

    }

    @Get('get-all')
    @UseGuards(JwtAuthGuard)
    public async getAllUsers(){
        return await this.userService.getAll();
    }

    // @Post('create')
    // @UsePipes(new ValidationPipe())
    // @UseGuards(LocalGuard)
    // public async postUser(@Body() user:CreateUserDTO){

    //     return await this.userService.createUser(user);
    // }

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
    @UseGuards(LocalGuard)
    public async checkUserCredentials(@Body() user:AuthUserDTO){
        // return await this.authService.validateUser(user);
    }

    @Delete('delete/:id')
    @UseGuards(LocalGuard)
    public async deleteUserByID(@Param('id') id:string){
        return await this.userService.deleteUserByID(parseInt(id));
    }

    @Put('update')
    @UsePipes(new ValidationPipe())
    @UseGuards(LocalGuard)
    public async updateUser(@Body() user:UpdateUserDTO){
        return await this.userService.updateUser(user);
    }
}
