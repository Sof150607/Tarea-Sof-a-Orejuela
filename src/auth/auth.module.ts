import { Module } from '@nestjs/common';

import { UserModule } from './user/user.module';
import { PermissionsModule } from './permissions/permissions.module';
import { RolePermissionsController } from './role_permissions/role_permissions.controller';
import { RolePermissionsModule } from './role_permissions/role_permissions.module';
import { RolesController } from './roles/roles.controller';
import { RolesModule } from './roles/roles.module';

@Module({
    imports: [UserModule, RolesModule, PermissionsModule, RolePermissionsModule],
    controllers: [RolePermissionsController, RolesController],
})
export class AuthModule {}
