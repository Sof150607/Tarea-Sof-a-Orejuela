import { PartialType } from '@nestjs/mapped-types';

import { CreateRolePermissionDto } from './create-role_permissions.dto';

export class UpdateRolePermissionDto extends PartialType(CreateRolePermissionDto) {}
