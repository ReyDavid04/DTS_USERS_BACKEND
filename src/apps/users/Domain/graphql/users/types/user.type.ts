import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
export class UserType {
    @Field(() => ID)
    id: string;

    @Field(() => String, { description: 'Username' })
    username: string;

    @Field(() => String, { description: 'Email address' })
    email: string;

    @Field(() => Number, { description: 'Clock number' })
    clock: number;

    @Field(() => ID, { nullable: true, description: 'Supervisor user ID' })
    supervisor?: string;

    @Field(() => Boolean, { description: 'Active status' })
    active: boolean;

    @Field(() => Boolean, { description: 'Authorized to access frontend' })
    authorized: boolean;

    @Field(() => Boolean, { description: 'Requires password change' })
    requiresPasswordChange: boolean;

    @Field(() => ID, { description: 'Business Unit ID' })
    businessUnitId: string;

    @Field(() => [ID], { description: 'Tool IDs assigned to user', defaultValue: [] })
    tools: string[];

    @Field(() => [ID], { description: 'Role IDs assigned to user', defaultValue: [] })
    roleIds: string[];

    @Field(() => ID, { description: 'Department ID' })
    departmentId: string;

    @Field(() => ID, { description: 'Profile Image ID' })
    profileImage: string;

    @Field(() => Date, { nullable: true, description: 'Creation date' })
    createdAt?: Date;

    @Field(() => Date, { nullable: true, description: 'Last update date' })
    updatedAt?: Date;
}
