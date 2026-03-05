import { Module } from '@nestjs/common';
import { GameModule } from './game/game.module';
import { ParticipantModule } from './participant/participant.module';
import { CommentModule } from './comment/comment.module';
import { SessionModule } from './session/session.module';

@Module({
  imports: [GameModule, ParticipantModule, CommentModule, SessionModule]
})
export class GamesModule {}
