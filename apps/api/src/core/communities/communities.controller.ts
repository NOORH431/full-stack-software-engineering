import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
} from '@nestjs/common';

import { CommunitiesService } from './communities.service.js';
import { Community } from './community.schema.js';
import { CreateCommunityDto } from './create-community.dto.js';
import { JoinCommunityDto } from './join-community.dto.js';
import { Membership } from './membership.schema.js';
import { ParseObjectIdPipe } from './parse-object-id.pipe.js';

@Controller('communities')
export class CommunitiesController {
  constructor(
    private readonly communitiesService: CommunitiesService,
  ) {}

  @Get()
  async findAll(
    @Query('search') search?: string,
  ) {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseObjectIdPipe) id: string,
  ) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  async create(
    @Body() createCommunityDto: CreateCommunityDto,
  ) {
    return this.communitiesService.create(createCommunityDto);
  }

  @Post(':id/members')
  async joinCommunity(
    @Param('id', ParseObjectIdPipe) communityId: string,
    @Body() joinCommunityDto: JoinCommunityDto,
  ): Promise<Membership> {
    return this.communitiesService.joinCommunity(
      communityId,
      joinCommunityDto.userId,
    );
  }
}