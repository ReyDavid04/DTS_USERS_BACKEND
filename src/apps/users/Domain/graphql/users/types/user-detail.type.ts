import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
export class BusinessUnitType {
    @Field(() => ID)
    id: string;

    @Field(() => String)
    name: string;

    @Field(() => Boolean)
    active: boolean;
}

@ObjectType()
export class RoleType {
    @Field(() => ID)
    id: string;

    @Field(() => String)
    name: string;

    @Field(() => String, { nullable: true })
    description?: string;

    @Field(() => Boolean)
    active: boolean;
}

@ObjectType()
export class DepartmentType {
    @Field(() => ID)
    id: string;

    @Field(() => String)
    name: string;

    @Field(() => Boolean)
    active: boolean;
}

@ObjectType()
export class ToolType {
    @Field(() => ID)
    id: string;

    @Field(() => String)
    title: string;

    @Field(() => String)
    link: string;

    @Field(() => [String], { nullable: true })
    toolMode?: string[];

    @Field(() => Boolean)
    active: boolean;

    @Field(() => BusinessUnitType, { nullable: true, description: 'Business unit associated with this tool' })
    businessUnit?: BusinessUnitType;
}

@ObjectType()
export class UserDetailType {
    @Field(() => ID)
    id: string;

    @Field(() => String)
    username: string;

    @Field(() => String)
    email: string;

    @Field(() => Number)
    clock: number;

    @Field(() => UserDetailType, { nullable: true, description: 'Supervisor information' })
    supervisor?: UserDetailType;

    @Field(() => Boolean)
    active: boolean;

    @Field(() => Boolean)
    authorized: boolean;

    @Field(() => Boolean)
    requiresPasswordChange: boolean;

    @Field(() => BusinessUnitType, { nullable: true })
    businessUnit?: BusinessUnitType;

    @Field(() => [ToolType], { nullable: true, defaultValue: [] })
    toolsData?: ToolType[];

    @Field(() => [RoleType], { nullable: true, defaultValue: [] })
    rolesData?: RoleType[];

    @Field(() => String, { nullable: true })
    profileImage?: string;

    @Field(() => DepartmentType, { nullable: true })
    departmentData?: DepartmentType;

    @Field(() => Date, { nullable: true })
    createdAt?: Date;

    @Field(() => Date, { nullable: true })
    updatedAt?: Date;
}
