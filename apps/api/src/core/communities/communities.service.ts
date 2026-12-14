
import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Community } from './community.type.js';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }

    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find(
      (community) => community.id === id,
    );

    if (!community) {
      throw new NotFoundException('Community not found');
    }

    return community;
  }

  create(data: {
    name: string;
    description: string;
    type: string;
  }): Community {
    const community: Community = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(community);

    return community;
  }
}
