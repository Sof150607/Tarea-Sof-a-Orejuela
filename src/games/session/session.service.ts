import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Session } from '../entities/session.entity';
import { Game } from '../entities/game.entity';
import { UserService } from '../../auth/user/user.service';

import { CreateSessionDto } from './dto/create-session.dto';
import { UpdateSessionDto } from './dto/update-session.dto';

@Injectable()
export class SessionService {
    constructor(
        @InjectRepository(Session)
        private readonly sessionRepository: Repository<Session>,
        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,
        private readonly usersService: UserService,
    ) {}

    async create(createSessionDto: CreateSessionDto): Promise<Session> {
        const game = await this.gameRepository.findOne({
            where: { id: createSessionDto.gameId },
        });

        if (!game) {
            throw new NotFoundException('Game not Found');
        }

        const host = await this.usersService.findById(createSessionDto.hostId);

        if (!host) {
            throw new NotFoundException('User not found');
        }

        const session = this.sessionRepository.create({
            status: createSessionDto.status,
            notes: createSessionDto.notes,
            game,
            host,
        });

        return this.sessionRepository.save(session);
    }

    async findAll(): Promise<Session[]> {
        return this.sessionRepository.find({
            relations: ['game', 'host', 'participants'],
        });
    }

    async findOne(id: number): Promise<Session> {
        const session = await this.sessionRepository.findOne({
            where: { id },
            relations: ['game', 'host', 'participants'],
        });

        if (!session) {
            throw new NotFoundException('Session not found');
        }

        return session;
    }

    async update(id: number, updateSessionDto: UpdateSessionDto): Promise<Session> {
        const session = await this.findOne(id);

        if (updateSessionDto.gameId) {
            const game = await this.gameRepository.findOne({
                where: { id: updateSessionDto.gameId },
            });

            if (!game) {
                throw new NotFoundException('Game not found');
            }

            session.game = game;
        }

        if (updateSessionDto.hostId) {
            const host = await this.usersService.findById(updateSessionDto.hostId);

            if (!host) {
                throw new NotFoundException('User not found');
            }

            session.host = host;
        }

        if (updateSessionDto.status) {
            session.status = updateSessionDto.status;
        }

        if (updateSessionDto.notes) {
            session.notes = updateSessionDto.notes;
        }

        return this.sessionRepository.save(session);
    }

    async remove(id: number): Promise<void> {
        const session = await this.findOne(id);
        await this.sessionRepository.remove(session);
    }
}
