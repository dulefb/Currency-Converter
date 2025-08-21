import { IsNotEmpty, IsString } from "class-validator";

export class AuthUserDTO{
    username: string;

    password: string;
}