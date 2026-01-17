import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductDto {

    // Frozamos la validación implicita
    @IsString()
    name: string;

    @IsString()
    @IsOptional()
    description: string;

    @IsNumber()
    // Intenta transformar el dato que llegue como string a un numero
    @Type(() => Number)
    price: number;
}
