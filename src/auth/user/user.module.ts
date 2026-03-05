import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from '../entities/user.entity';
import { RolesModule } from '../roles/roles.module';

import { UserService } from './user.service';

@Module({
    providers: [UserService],
    imports: [TypeOrmModule.forFeature([User]), RolesModule],
})
export class UserModule {}
