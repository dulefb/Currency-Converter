import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDTO } from './dto/createUserDTO';

@Injectable()
export class UserService {

    constructor(@InjectRepository(User) private readonly repo: Repository<User>){

    }

    public async getAll(){
        return await this.repo.find();
    }

    public async createUser(user: CreateUserDTO){
        return await this.repo.save(user);
    }
}
