import { Body, Controller, HttpException, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthUserDTO } from './dto/authUserDTO';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService){
        
    }
    
    @Post('login')
    async login(@Body() authUser: AuthUserDTO){
        const validation = await this.authService.validateUser(authUser);

        if(!validation)
            throw new HttpException(validation.message,validation.statusCode);

        return validation;
    }
}
