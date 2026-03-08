import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Permission } from '../entities/permission.entity';

import { PermissionsService } from './permissions.service';
import { PermissionsController } from './permissions.controller';

@Module({
    providers: [PermissionsService],
    imports: [TypeOrmModule.forFeature([Permission])],
    controllers: [PermissionsController],
    exports: [PermissionsService],
})
export class PermissionsModule {}
