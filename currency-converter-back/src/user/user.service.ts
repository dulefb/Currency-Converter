import { BadRequestException, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDTO } from './dto/createUserDTO';
import { hashPassword, verifyPassword } from 'src/scripts/argon-hash';
import { UpdateUserDTO } from './dto/updateUserDTO';
import { AuthUserDTO } from 'src/auth/dto/authUserDTO';
import { MessageBody } from 'src/auth/dto/messageBodyDTO';

@Injectable()
export class UserService {

    constructor(@InjectRepository(User) private readonly repo: Repository<User>){

    }

    public async getAll(){
        return await this.repo.find();
    }

    public async createUser(user: CreateUserDTO){

        const userWithSameEmail = await this.repo.findOneBy({email:user.email});
        if(userWithSameEmail)
            throw new HttpException('This email is already taken, please try different one...',HttpStatus.BAD_REQUEST);

        const newUser:CreateUserDTO = {
            name: user.name,
            lastname: user.lastname,
            email: user.email,
            password: await hashPassword(user.password)
        }

        return await this.repo.save(newUser);
    }

    public async getUserByID(id:number){
        return await this.repo.findOneBy({ id:id });
    }

    public async getUserByEmail(email:string){
        return await this.repo.findOneBy({ email:email });
    }

    public async checkUser({username, password}: AuthUserDTO){
        console.log(username,password);
        const resp = await this.repo.findOneBy({ email: username });

        if(resp===null){
            return new MessageBody('User was not found, check your email.',false,HttpStatus.BAD_REQUEST);
        }


        const verify = await verifyPassword(resp.password,password);
        if(!verify){
            return new MessageBody('Incorrect password, try again',false,HttpStatus.BAD_REQUEST);
        }

        return new MessageBody('Valid credentials...',true,HttpStatus.ACCEPTED,resp);
        
    }

    public async deleteUserByID(id:number){

        const exists = await this.repo.findOneBy({ id:id });
        if(exists===null)
            throw new HttpException('User was not found.', HttpStatus.BAD_REQUEST);

        const resp = await this.repo.delete({ id:id });
        if(resp.affected!==1)
            throw new HttpException('A problem occured...',HttpStatus.INTERNAL_SERVER_ERROR);

        return HttpStatus.OK;
    }

    public async updateUser(user:UpdateUserDTO){

        const exists = await this.repo.findOneBy({ id:user.id });
        if(exists===null)
            throw new HttpException('User was not found.', HttpStatus.BAD_REQUEST);

        const newUser:UpdateUserDTO={
            id:user.id,
            name:user.name,
            lastname:user.lastname,
            email:user.email,
            password:(user.password) ? await hashPassword(user.password) : undefined
        }

        const resp = await this.repo.update( { id:newUser.id }, newUser);
        if(resp.affected!==1)
            throw new HttpException('A problem occured...',HttpStatus.INTERNAL_SERVER_ERROR);

        return HttpStatus.OK;
    }
}
