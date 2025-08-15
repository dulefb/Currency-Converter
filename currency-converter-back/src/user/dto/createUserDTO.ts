import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";

export class CreateUserDTO{
   
    @IsNotEmpty()
    @IsString()
    @Length(3)
    name: string;

    @IsNotEmpty()
    @IsString()
    @Length(3)
    lastname: string;

    @IsNotEmpty()
    @IsString()
    @IsEmail()
    email:string;

    @IsNotEmpty()
    @IsString()
    @Length(8)
    password:string;

}