
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Community } from './community.schema.js';
import { Membership } from './membership.schema.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private communityModel: Model<Community>,

    @InjectModel(Membership.name)
    private membershipModel: Model<Membership>,

    private usersService: UsersService,
  ) {}

  // Get all communities, with optional text search
  async findAll(search?: string) {
    const filter = search
      ? { $text: { $search: search } }
      : {};

    return this.communityModel
      .find(filter)
      .sort({ createdAt: -1 })
      .limit(50)
      .lean()
      .exec();
  }

  // Get one community by ID
  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid community ID');
    }

    const community = await this.communityModel
      .findById(id)
      .lean()
      .exec();

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  // Create a community and automatically make its creator an admin
  async create(data: {
    name: string;
    description?: string;
    type: string;
    createdBy: string;
  }) {
    const user = await this.usersService.findOne(data.createdBy);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const slug = data.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    try {
      const community = await this.communityModel.create({
        name: data.name,
        description: data.description ?? '',
        type: data.type,
        slug,
        createdBy: new Types.ObjectId(data.createdBy),
      });

      await this.membershipModel.create({
        user: new Types.ObjectId(data.createdBy),
        community: community._id,
        role: 'admin',
      });

      return community;
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException('That name is already taken');
      }

      throw error;
    }
  }

  // Join an existing community
  async joinCommunity(
    communityId: string,
    userId: string,
  ) {
    await this.findOne(communityId);

    await this.usersService.findOne(userId);

    try {
      return await this.membershipModel.create({
        user: new Types.ObjectId(userId),
        community: new Types.ObjectId(communityId),
        role: 'member',
      });
    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException('Already a member');
      }

      throw error;
    }
  }
}
