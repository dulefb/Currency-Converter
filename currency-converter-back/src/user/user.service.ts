import { BadRequestException, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDTO } from './dto/createUserDTO';
import { hashPassword, verifyPassword } from 'src/scripts/argon-hash';

@Injectable()
export class UserService {

    constructor(@InjectRepository(User) private readonly repo: Repository<User>){

    }

    public async getAll(){
        return await this.repo.find();
    }

    public async createUser(user: CreateUserDTO){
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

    public async checkUser(email:string, password:string){
        const resp = await this.repo.findOneBy({ email: email });

        if(resp===null)
            throw new HttpException('User was not found, check your email.', HttpStatus.BAD_REQUEST);


        const verify = await verifyPassword(resp.password,password);
        if(!verify){
            throw new HttpException('Incorrect password, try again',HttpStatus.BAD_REQUEST);
        }

        return resp;
    }
}
