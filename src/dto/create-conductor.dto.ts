import {  IsNotEmpty, IsOptional, IsString, Length } from 'class-validator'; 
export class CreateConductorDto { 
    @IsString() 
    @IsNotEmpty()
    fullName: string;

    @IsString() 
    @IsOptional()
    @Length(10,10) 
    identificacion: string;
    
    @IsString() 
    @IsNotEmpty() 
    fecha_nacimiento: string;
    
    @IsString() 
    @IsNotEmpty() 
    numero_licencia: string; 

    @IsString() 
    @IsNotEmpty() 
    tipo_licencia: string;
    
    @IsString() 
    @IsNotEmpty() 
    fecha_vencimiento_licencia: string;

    @IsString() 
    @IsNotEmpty() 
    telefono: string;

    @IsString() 
    @IsNotEmpty() 
    direccion: string;

    @IsString() 
    @IsNotEmpty() 
    estado: string;

    @IsString() 
    @IsNotEmpty() 
    vehiculo_asignado: string;

    @IsString() 
    @IsNotEmpty() 
    contacto_emergencia: string;

    
}