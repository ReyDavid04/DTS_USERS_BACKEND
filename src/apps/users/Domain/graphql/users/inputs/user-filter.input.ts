import { InputType, Field, ID } from '@nestjs/graphql';
import { IsOptional, IsString, IsBoolean, IsMongoId } from 'class-validator';

@InputType()
export class UserFilterInput {
    @Field(() => String, { nullable: true, description: 'Filter by username' })
    @IsOptional()
    @IsString()
    username?: string;

    @Field(() => String, { nullable: true, description: 'Filter by email' })
    @IsOptional()
    @IsString()
    email?: string;

    @Field(() => ID, { nullable: true, description: 'Filter by Business Unit ID' })
    @IsOptional()
    @IsMongoId()
    businessUnitId?: string;

    @Field(() => ID, { nullable: true, description: 'Filter by Department ID' })
    @IsOptional()
    @IsMongoId()
    departmentId?: string;

    @Field(() => ID, { nullable: true, description: 'Filter by Role ID' })
    @IsOptional()
    @IsMongoId()
    roleId?: string;

    @Field(() => Boolean, { nullable: true, description: 'Filter by active status' })
    @IsOptional()
    @IsBoolean()
    active?: boolean;
}
