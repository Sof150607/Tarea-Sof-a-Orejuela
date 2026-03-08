import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RolePermission } from '../entities/role-permission.entity';
import { RolesModule } from '../roles/roles.module';
import { PermissionsModule } from '../permissions/permissions.module';

import { RolePermissionsService } from './role_permissions.service';
import { RolePermissionsController } from './role_permissions.controller';

@Module({
    imports: [TypeOrmModule.forFeature([RolePermission]), RolesModule, PermissionsModule],
    providers: [RolePermissionsService],
    controllers: [RolePermissionsController],
    exports: [RolePermissionsService],
})
export class RolePermissionsModule {}
