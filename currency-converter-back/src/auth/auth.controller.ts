import { Body, Controller, Get, HttpException, Post, Req, Request, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthUserDTO } from './dto/authUserDTO';
import { AuthGuard } from '@nestjs/passport';
import { LocalGuard } from './guards/local.guard';
// import { Request } from 'express';
import { JwtAuthGuard } from './guards/jwt.guard';
import { CreateUserDTO } from 'src/user/dto/createUserDTO';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService, private userService:UserService){
        
    }
    
    @Post('login')
    // @UseGuards(LocalGuard)
    @UsePipes(new ValidationPipe())
    async login(@Request() req, @Body() authUser: AuthUserDTO){

        //nije potrebno da se validira user, LocalGurad invokuje LocalStrategy koji ce sam da validira usera.
        // console.log(req.user);
        // const validation = await this.authService.validateUser(authUser);

        // if(!validation)
        //     throw new HttpException(validation.message,validation.statusCode);

        // return validation;

        return this.authService.validateUser(authUser);

    }

    @Post('signup')
    @UsePipes(new ValidationPipe())
    public async postUser(@Body() user:CreateUserDTO){

        const newUser = await this.userService.createUser(user);
        return this.authService.validateUser({
            username:user.email,
            password:user.password
        });
    }

    @Get('status')
    @UseGuards(JwtAuthGuard)
    async checkUser(@Request() req){
        //U header-u, kada se sa client strane salje request, dodati novi header
        // 'Authorization': 'Bearer <ovde ide token koji je vracen sa servera>';
        return req.user;
    }
}
