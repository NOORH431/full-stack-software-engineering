
import {
  IsIn,
  IsMongoId,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @Length(3, 100)
  name: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  description?: string;

  @IsString()
  @IsIn(['estate', 'school', 'cooperative', 'other'])
  type: string;

  @IsMongoId()
  createdBy: string;
}
