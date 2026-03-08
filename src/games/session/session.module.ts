import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Session } from '../entities/session.entity';
import { Game } from '../entities/game.entity';
import { UserModule } from '../../auth/user/user.module';

import { SessionService } from './session.service';
import { SessionController } from './session.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Session, Game]), UserModule],
    controllers: [SessionController],
    providers: [SessionService],
})
export class SessionModule {}
