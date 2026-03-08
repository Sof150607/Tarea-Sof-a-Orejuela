import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Permission } from '../entities/permission.entity';

import { CreatePermissionDto } from './dto/create-permissions.dto';
import { UpdatePermissionDto } from './dto/update-permissions.dto';

@Injectable()
export class PermissionsService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    findAll() {
        return this.permissionRepository.find();
    }

    findById(id: number) {
        return this.permissionRepository.findOneBy({ id });
    }

    findByName(name: string) {
        return this.permissionRepository.findOne({
            where: { name },
        });
    }

    async create(createPermissionDto: CreatePermissionDto) {
        const newPermission = this.permissionRepository.create(createPermissionDto);
        return this.permissionRepository.save(newPermission);
    }

    async update(id: number, updatePermissionDto: UpdatePermissionDto) {
        await this.permissionRepository.update(id, updatePermissionDto);
        return this.permissionRepository.findOneBy({ id });
    }

    async remove(id: number) {
        const result = await this.permissionRepository.delete(id);

        if (result.affected) {
            return { id };
        }

        return null;
    }
}
