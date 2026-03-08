import { Controller, Get, Param } from '@nestjs/common';

import { RolePermissionsService } from './role_permissions.service';

@Controller('/role-permissions')
export class RolePermissionsController {
    constructor(private readonly rolePermissionsService: RolePermissionsService) {}

    @Get()
    findAll() {
        return this.rolePermissionsService.findAll();
    }

    @Get(':id')
    findById(@Param('id') id: string) {
        return this.rolePermissionsService.findById(+id);
    }
}
