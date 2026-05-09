import { IsEmail, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator'; 
export class CreateVehicleDto { 
    @IsString() 
    @IsNotEmpty()
    @Length(6,6) 
    placa: string;

    @IsString() 
    @IsOptional() 
    color: string; 
    
    @IsString() 
    @IsNotEmpty() 
    modelo: string; 

    @IsString() 
    @IsNotEmpty() 
    marca: string; 

    
}