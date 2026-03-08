import { Controller, Get, Post, Patch, Param, Body } from '@nestjs/common';

import { RolesService } from './roles.service';
import { CreateRolesDto } from './dto/create-roles.dto';
import { UpdateRolesDto } from './dto/update-roles.dto';

@Controller('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) {}

    @Get()
    findAll() {
        return this.rolesService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.rolesService.findById(+id);
    }

    @Post()
    create(@Body() createRolesDto: CreateRolesDto) {
        return this.rolesService.create(createRolesDto);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateRolesDto: UpdateRolesDto) {
        return this.rolesService.update(+id, updateRolesDto);
    }
}
