import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Game } from '../entities/game.entity';
import { UserService } from '../../auth/user/user.service';

import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

@Injectable()
export class GameService {
    constructor(
        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,

        private readonly usersService: UserService,
    ) {}

    async create(createGameDto: CreateGameDto): Promise<Game> {
        const user = await this.usersService.findById(createGameDto.createdById);

        if (!user) {
            throw new NotFoundException('User not found');
        }

        const newGame = this.gameRepository.create({
            ...createGameDto,
            category: createGameDto.category,
            createdBy: user,
        });

        return this.gameRepository.save(newGame);
    }

    async findAll(): Promise<Game[]> {
        return await this.gameRepository.find({
            relations: ['createdBy'],
        });
    }

    async findOne(id: number): Promise<Game> {
        const game = await this.gameRepository.findOne({
            where: { id },
            relations: ['createdBy'],
        });

        if (!game) {
            throw new NotFoundException('Game not found');
        }

        return game;
    }

    async update(id: number, updateGameDto: UpdateGameDto): Promise<Game> {
        const game = await this.findOne(id);

        if (updateGameDto.createdById) {
            const user = await this.usersService.findById(updateGameDto.createdById);

            if (!user) {
                throw new NotFoundException('User not found');
            }

            game.createdBy = user;
        }

        if (updateGameDto.name) {
            game.name = updateGameDto.name;
        }

        if (updateGameDto.description) {
            game.description = updateGameDto.description;
        }

        if (updateGameDto.minPlayers) {
            game.minPlayers = updateGameDto.minPlayers;
        }

        if (updateGameDto.maxPlayers) {
            game.maxPlayers = updateGameDto.maxPlayers;
        }

        if (updateGameDto.category) {
            game.category = updateGameDto.category;
        }

        return this.gameRepository.save(game);
    }

    async remove(id: number): Promise<void> {
        const game = await this.findOne(id);

        await this.gameRepository.remove(game);
    }
}
