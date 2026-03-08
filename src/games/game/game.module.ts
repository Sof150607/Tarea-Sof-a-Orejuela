import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Game } from '../entities/game.entity';
import { UserModule } from '../../auth/user/user.module';

import { GameService } from './game.service';
import { GameController } from './game.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Game]), UserModule],
    providers: [GameService],
    controllers: [GameController],
})
export class GameModule {}
