import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Comment } from '../entities/comment.entity';
import { Game } from '../entities/game.entity';
import { UserService } from '../../auth/user/user.service';

import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

@Injectable()
export class CommentService {
    constructor(
        @InjectRepository(Comment)
        private readonly commentRepository: Repository<Comment>,

        @InjectRepository(Game)
        private readonly gameRepository: Repository<Game>,

        private readonly usersService: UserService,
    ) {}

    async create(createCommentDto: CreateCommentDto): Promise<Comment> {
        const game = await this.gameRepository.findOne({
            where: { id: createCommentDto.gameId },
        });

        if (!game) {
            throw new NotFoundException('Game not found');
        }

        const user = await this.usersService.findById(createCommentDto.userId);

        if (!user) {
            throw new NotFoundException('User not found');
        }

        const newComment = this.commentRepository.create({
            content: createCommentDto.content,
            game,
            user,
        });

        return this.commentRepository.save(newComment);
    }

    async findAll(): Promise<Comment[]> {
        return this.commentRepository.find({
            relations: ['game', 'user'],
        });
    }

    async findOne(id: number): Promise<Comment> {
        const comment = await this.commentRepository.findOne({
            where: { id },
            relations: ['game', 'user'],
        });

        if (!comment) {
            throw new NotFoundException('Comment not found');
        }

        return comment;
    }

    async update(id: number, updateCommentDto: UpdateCommentDto): Promise<Comment> {
        const comment = await this.findOne(id);

        if (updateCommentDto.content) {
            comment.content = updateCommentDto.content;
        }

        return this.commentRepository.save(comment);
    }

    async remove(id: number): Promise<void> {
        const comment = await this.findOne(id);

        await this.commentRepository.remove(comment);
    }
}
