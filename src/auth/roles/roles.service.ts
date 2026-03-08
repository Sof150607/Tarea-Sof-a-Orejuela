import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { Role } from '../entities/role.entity';

import { CreateRolesDto } from './dto/create-roles.dto';
import { UpdateRolesDto } from './dto/update-roles.dto';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
    ) {}

    findAll() {
        return this.roleRepository.find();
    }

    findByName(name: string) {
        return this.roleRepository.findOneBy({ name });
    }

    async create(createRolesDto: CreateRolesDto) {
        const newRole = this.roleRepository.create(createRolesDto);
        return this.roleRepository.save(newRole);
    }

    async update(id: number, updateRolesDto: UpdateRolesDto) {
        await this.roleRepository.update(id, updateRolesDto);
        return this.roleRepository.findOneBy({ id });
    }

    findById(id: number) {
        return this.roleRepository.findOneBy({ id });
    }
}
