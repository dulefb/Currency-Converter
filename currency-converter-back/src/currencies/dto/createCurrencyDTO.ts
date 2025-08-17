import { IsNotEmpty, IsString, Length } from "class-validator";

export class CreateCurrencyDTO{

    @IsNotEmpty()
    @IsString()
    @Length(3,3)
    code: string;

    @IsNotEmpty()
    @IsString()
    @Length(3)
    name: string;
}