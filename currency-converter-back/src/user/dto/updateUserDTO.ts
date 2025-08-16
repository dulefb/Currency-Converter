
import { IsEmail, IsNotEmpty, IsOptional, IsString, Length } from "class-validator";

export class UpdateUserDTO{
   
    @IsNotEmpty()
    id:number;

    @IsOptional()
    @IsString()
    @Length(3)
    name: string;

    @IsOptional()
    @IsString()
    @Length(3)
    lastname: string;

    @IsOptional()
    @IsString()
    @IsEmail()
    email:string;

    @IsOptional()
    @IsString()
    @Length(8)
    password:string;

}