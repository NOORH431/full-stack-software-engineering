import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { CommunitiesController } from './communities.controller.js';
import { CommunitiesService } from './communities.service.js';

import {
  Community,
  CommunitySchema,
} from './community.schema.js';

import {
  Membership,
  MembershipSchema,
} from './membership.schema.js';

import { UsersModule } from '../users/users.module.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Community.name, schema: CommunitySchema },
      { name: Membership.name, schema: MembershipSchema },
    ]),
    UsersModule,
  ],
  controllers: [CommunitiesController],
  providers: [CommunitiesService],
})
export class CommunitiesModule {}