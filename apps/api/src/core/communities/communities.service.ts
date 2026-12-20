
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
import { User } from '../users/user.schema.js';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private communityModel: Model<Community>,

    @InjectModel(Membership.name)
    private membershipModel: Model<Membership>,

    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  async findAll(search?: string): Promise<Community[]> {
    if (!search) {
      return this.communityModel.find().exec();
    }

    return this.communityModel
      .find({ $text: { $search: search } })
      .exec();
  }

  async findOne(id: string): Promise<Community> {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid community ID');
    }

    const community = await this.communityModel.findById(id).exec();

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  async create(data: {
    name: string;
    description: string;
    type: string;
    userId: string;
  }): Promise<Community> {
    if (!Types.ObjectId.isValid(data.userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const user = await this.userModel.findById(data.userId).exec();

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const slug = data.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const community = await this.communityModel.create({
      name: data.name,
      description: data.description,
      type: data.type,
      slug,
    });

    await this.membershipModel.create({
      user: data.userId,
      community: community._id,
      role: 'admin',
    });

    return community;
  }

  async joinCommunity(
    communityId: string,
    userId: string,
  ): Promise<Membership> {
    if (!Types.ObjectId.isValid(communityId)) {
      throw new BadRequestException('Invalid community ID');
    }

    if (!Types.ObjectId.isValid(userId)) {
      throw new BadRequestException('Invalid user ID');
    }

    const community = await this.communityModel
      .findById(communityId)
      .exec();

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    const user = await this.userModel.findById(userId).exec();

    if (!user) {
      throw new NotFoundException('User not found');
    }

    try {
      return await this.membershipModel.create({
        user: userId,
        community: communityId,
        role: 'member',
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === 11000
      ) {
        throw new ConflictException(
          'User is already a member of this community',
        );
      }

      throw error;
    }
  }
}
