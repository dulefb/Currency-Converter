import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { AuthUserDTO } from './dto/authUserDTO';
import { JwtService } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {

    constructor(private jwtService: JwtService, private userService: UserService){

    }

    async validateUser(authUser: AuthUserDTO){
        const checkStatus = await this.userService.checkUser(authUser)
        if(checkStatus.status){
            const {password, ...signUser} = checkStatus.body;
            const token = this.jwtService.sign({...signUser});
            checkStatus.token=token;
        }

        return checkStatus;
    }
}
