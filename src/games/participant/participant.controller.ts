import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';

import { ParticipantService } from './participant.service';
import { CreateParticipantDto } from './dto/create-participant.dto';

@Controller('participants')
export class ParticipantController {
    constructor(private readonly participantService: ParticipantService) {}

    @Post()
    create(@Body() createParticipantDto: CreateParticipantDto) {
        return this.participantService.create(createParticipantDto);
    }

    @Get()
    findAll() {
        return this.participantService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.participantService.findOne(+id);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.participantService.remove(+id);
    }
}
