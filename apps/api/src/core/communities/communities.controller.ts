
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';
import type { Community } from './community.type.js';

@Controller('communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  findAll(@Query('search') search?: string): Community[] {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Community {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(
    @Body()
    body: {
      name: string;
      description: string;
      type: string;
    },
  ): Community {
    return this.communitiesService.create(body);
  }
}
