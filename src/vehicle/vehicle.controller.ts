import { Body, Controller, Post, Get, Param, ParseIntPipe, Patch, Delete, HttpCode } from '@nestjs/common'; 
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from 'src/dto/create-vehicle.dto';
import { UpdateVehicleDto } from 'src/dto/update-vehicle.dto';

@Controller('vehicle') 
export class VehicleController { 
    constructor(private readonly vehicleService: VehicleService) { } 

    @Post() 
    create(@Body() dto: CreateVehicleDto) { 
        return this.vehicleService.create(dto); 
    }

    @Get() findAll() { 
        return this.vehicleService.findAll(); 
    }

    @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { 
        return this.vehicleService.findOne(id); 
    }

    @Patch(':id') 
    update( 
        @Param('id', ParseIntPipe) id: number, 
        @Body() dto: UpdateVehicleDto 
    ) { 
        return this.vehicleService.update(id, dto); 
    }

    @Delete(':id') 
    @HttpCode(204) 
    remove(@Param('id', ParseIntPipe) id: number) { 
        this.vehicleService.remove(id); 
    }
}