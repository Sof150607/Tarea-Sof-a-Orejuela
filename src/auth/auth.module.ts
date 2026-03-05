import { Module } from '@nestjs/common';

import { UserModule } from './user/user.module';
import { RolesModule } from './roles/roles.module';

@Module({
    imports: [UserModule, RolesModule],
})
export class AuthModule {}
