import { Injectable, NotFoundException } from '@nestjs/common'; 
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehicleDto } from 'src/dto/create-vehicle.dto';
import { UpdateVehicleDto } from 'src/dto/update-vehicle.dto';
import { Vehicle } from '@prisma/client';

@Injectable() 
export class VehicleService {

    constructor(private readonly prisma: PrismaService) { } 
    
    private vehicle: Vehicle[] = []; 
    private nextId = 1;

    async create(dto: CreateVehicleDto)  { 
        return this.prisma.vehicle.create({ 
                data: { 
                placa: dto.placa, 
                color: dto.color, 
                modelo: dto.modelo,
                marca: dto.marca, 
            }, 
        });

        /*const newVehicle: Vehicle = { 
            id: this.nextId++, 
            placa: dto.placa, 
            color: dto.color, 
            modelo: dto.modelo, 
            marca: dto.marca,
            isActive: true, 
            createdAt: new Date().toISOString(), 
        }; 
        this.vehicle.push(newVehicle); 
        return newVehicle; 
        */
    } 
    async findAll() { 
        return this.prisma.vehicle.findMany({ 
            orderBy: { id: 'asc' }, 
        }); 
    }  
    async findOne(id: number) { 
        const vehicle = this.vehicle.find(c => c.id === id); 
        if (!vehicle) throw new NotFoundException(`Vehicle ${id} no existe`); 
        return vehicle; 
    } 
    async update(id: number, dto: UpdateVehicleDto) { 
        await this.findOne(id); // asegura 404 si no existe 
        return this.prisma.vehicle.update({ 
            where: { id }, 
            data: dto, 
        });
    } 
    async remove(id: number) { 
        await this.findOne(id); 
        await this.prisma.vehicle.delete({ where: { id } }); 
    } 
}
