
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class Profile {
  @Prop({ required: true, trim: true })
  bio: string;

  @Prop({ type: [String], default: [] })
  skills: string[];
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ type: ProfileSchema, required: true })
  profile: Profile;
}

export const UserSchema = SchemaFactory.createForClass(User);
