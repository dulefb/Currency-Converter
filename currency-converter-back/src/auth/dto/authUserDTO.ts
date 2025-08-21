import { IsNotEmpty, IsString } from "class-validator";

export class AuthUserDTO{
    id:number;
    
    username: string;

    password: string;
}