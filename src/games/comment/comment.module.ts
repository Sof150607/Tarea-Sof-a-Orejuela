import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Comment } from '../entities/comment.entity';
import { Game } from '../entities/game.entity';
import { UserModule } from '../../auth/user/user.module';

import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Comment, Game]), UserModule],
    controllers: [CommentController],
    providers: [CommentService],
})
export class CommentModule {}
