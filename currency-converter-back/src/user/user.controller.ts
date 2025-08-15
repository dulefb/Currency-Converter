import { Body, Controller, Get, Post, UsePipes, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO } from './dto/createUserDTO';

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
}
