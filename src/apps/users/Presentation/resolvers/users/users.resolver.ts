import { Resolver, Query, Args, ID } from '@nestjs/graphql';
import { Injectable } from '@nestjs/common';
import { UserType, UserDetailType, UserFilterInput } from '../../../Domain/graphql/users';
import { GetUserUseCase } from '../../../Application/usecases/collector/users';

@Resolver(() => UserType)
@Injectable()
export class UsersResolver {
    constructor(
        private readonly getUserUseCase: GetUserUseCase,
    ) { }

    @Query(() => UserType, {
        name: 'user',
        description: 'Get user by ID - returns basic user information with IDs',
        nullable: true,
    })
    async getUser(@Args('id', { type: () => ID }) id: string): Promise<UserType | null> {
        const user = await this.getUserUseCase.execute(id);

        if (!user) return null;

        return {
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            profileImage: user.profileImage?.toString(),
            supervisor: user.supervisor?.toString(),
            active: user.active,
            authorized: user.authorized,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnitId: user.businessUnitId?.toString(),
            tools: user.tools?.map(t => t.toString()) || [],
            roleIds: user.roleIds?.map(r => r.toString()) || [],
            departmentId: user.departmentId?.toString(),
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    @Query(() => [UserType], {
        name: 'users',
        description: 'Get all active users with optional filters',
    })
    async getAllUsers(
        @Args('filter', { type: () => UserFilterInput, nullable: true }) filter?: UserFilterInput
    ): Promise<UserType[]> {
        let users;

        if (filter?.businessUnitId) {
            users = await this.getUserUseCase.executeGetByBusinessUnitId(filter.businessUnitId, filter);
        } else if (filter?.departmentId) {
            users = await this.getUserUseCase.executeGetByDepartmentId(filter.departmentId, filter);
        } else if (filter?.roleId) {
            users = await this.getUserUseCase.executeGetByRoleId(filter.roleId, filter);
        } else {
            users = await this.getUserUseCase.executeGetAll();
        }

        return users.map(user => ({
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            profileImage: user.profileImage?.toString(),
            supervisor: user.supervisor?.toString(),
            active: user.active,
            authorized: user.authorized,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnitId: user.businessUnitId?._id?.toString() || user.businessUnitId?.toString(),
            tools: user.tools?.map(t => t._id?.toString() || t.toString()) || [],
            roleIds: user.roleIds?.map(r => r._id?.toString() || r.toString()) || [],
            departmentId: user.departmentId?._id?.toString() || user.departmentId?.toString(),
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }));
    }

    @Query(() => [UserType], {
        name: 'usersByIds',
        description: 'Get multiple users by their IDs',
    })
    async getUsersByIds(
        @Args('ids', { type: () => [ID] }) ids: string[]
    ): Promise<UserType[]> {
        const users = await this.getUserUseCase.executeGetByIds(ids);

        return users.map(user => ({
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            profileImage: user.profileImage?.toString(),
            supervisor: user.supervisor?.toString(),
            active: user.active,
            authorized: user.authorized,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnitId: user.businessUnitId?._id?.toString() || user.businessUnitId?.toString(),
            tools: user.tools?.map(t => t._id?.toString() || t.toString()) || [],
            roleIds: user.roleIds?.map(r => r._id?.toString() || r.toString()) || [],
            departmentId: user.departmentId?._id?.toString() || user.departmentId?.toString(),
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }));
    }

    @Query(() => [UserType], {
        name: 'usersByBusinessUnit',
        description: 'Get all users in a specific business unit',
    })

    @Query(() => [UserType], {
        name: 'usersByDepartment',
        description: 'Get all users in a specific department',
    })
    async getUsersByDepartment(
        @Args('departmentId', { type: () => ID }) departmentId: string
    ): Promise<UserType[]> {
        const users = await this.getUserUseCase.executeGetByDepartmentId(departmentId);

        return users.map(user => ({
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            profileImage: user.profileImage?.toString(),
            supervisor: user.supervisor?.toString(),
            active: user.active,
            authorized: user.authorized,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnitId: user.businessUnitId?._id?.toString() || user.businessUnitId?.toString(),
            tools: user.tools?.map(t => t._id?.toString() || t.toString()) || [],
            roleIds: user.roleIds?.map(r => r._id?.toString() || r.toString()) || [],
            departmentId: user.departmentId?._id?.toString() || user.departmentId?.toString(),
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }));
    }

    @Query(() => [UserType], {
        name: 'usersByRole',
        description: 'Get all users with a specific role',
    })
    async getUsersByRole(
        @Args('roleId', { type: () => ID }) roleId: string
    ): Promise<UserType[]> {
        const users = await this.getUserUseCase.executeGetByRoleId(roleId);

        return users.map(user => ({
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            profileImage: user.profileImage?.toString(),
            supervisor: user.supervisor?.toString(),
            active: user.active,
            authorized: user.authorized,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnitId: user.businessUnitId?._id?.toString() || user.businessUnitId?.toString(),
            tools: user.tools?.map(t => t._id?.toString() || t.toString()) || [],
            roleIds: user.roleIds?.map(r => r._id?.toString() || r.toString()) || [],
            departmentId: user.departmentId?._id?.toString() || user.departmentId?.toString(),
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }));
    }

    @Query(() => UserDetailType, {
        name: 'userDetail',
        description: 'Get detailed user information with populated relationships (BusinessUnit, Roles, Tools, Department)',
        nullable: true,
    })
    async getUserDetail(
        @Args('id', { type: () => ID }) id: string
    ): Promise<UserDetailType | null> {
        const user = await this.getUserUseCase.execute(id);

        if (!user) return null;

        return {
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            profileImage: user.profileImage?.toString(),
            supervisor: user.supervisor ? {
                id: user.supervisor._id?.toString() || user.supervisor.id,
                username: user.supervisor.username,
                email: user.supervisor.email,
                clock: user.supervisor.clock,
                active: user.supervisor.active,
                authorized: user.supervisor.authorized,
                requiresPasswordChange: user.supervisor.requiresPasswordChange,
            } : undefined,
            active: user.active,
            authorized: user.authorized,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnit: user.businessUnitId ? {
                id: user.businessUnitId._id?.toString() || user.businessUnitId.id || user.businessUnitId.toString(),
                name: user.businessUnitId.name || '',
                active: user.businessUnitId.active ?? true,
            } : undefined,
            toolsData: user.tools?.map(t => ({
                id: t._id?.toString() || t.id || t.toString(),
                title: t.title || '',
                link: t.link || '',
                toolMode: t.toolMode || [],
                active: t.active ?? true,
                businessUnit: t.businessUnitId ? {
                    id: t.businessUnitId._id?.toString() || t.businessUnitId.id || t.businessUnitId.toString(),
                    name: t.businessUnitId.name || '',
                    active: t.businessUnitId.active ?? true,
                } : undefined,
            })) || [],
            rolesData: user.roleIds?.map(r => ({
                id: r._id?.toString() || r.id || r.toString(),
                name: r.name || '',
                description: r.description,
                active: r.active ?? true,
            })) || [],
            departmentData: user.departmentId ? {
                id: user.departmentId._id?.toString() || user.departmentId.id || user.departmentId.toString(),
                name: user.departmentId.name || '',
                active: user.departmentId.active ?? true,
            } : undefined,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        };
    }

    @Query(() => [UserDetailType], {
        name: 'usersDetail',
        description: 'Get all users with detailed information and populated relationships',
    })
    async getAllUsersDetail(): Promise<UserDetailType[]> {
        const users = await this.getUserUseCase.executeGetAll();

        return users.map(user => ({
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            authorized: user.authorized,
            supervisor: user.supervisor ? {
                id: user.supervisor._id?.toString() || user.supervisor.id,
                username: user.supervisor.username,
                email: user.supervisor.email,
                clock: user.supervisor.clock,
                active: user.supervisor.active,
                authorized: user.supervisor.authorized,
                requiresPasswordChange: user.supervisor.requiresPasswordChange,
            } : undefined,
            active: user.active,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnit: user.businessUnitId ? {
                id: user.businessUnitId._id?.toString() || user.businessUnitId.id || user.businessUnitId.toString(),
                name: user.businessUnitId.name || '',
                active: user.businessUnitId.active ?? true,
            } : undefined,
            toolsData: user.tools?.map(t => ({
                id: t._id?.toString() || t.id || t.toString(),
                title: t.title || '',
                link: t.link || '',
                toolMode: t.toolMode || [],
                active: t.active ?? true,
                businessUnit: t.businessUnitId ? {
                    id: t.businessUnitId._id?.toString() || t.businessUnitId.id || t.businessUnitId.toString(),
                    name: t.businessUnitId.name || '',
                    active: t.businessUnitId.active ?? true,
                } : undefined,
            })) || [],
            rolesData: user.roleIds?.map(r => ({
                id: r._id?.toString() || r.id || r.toString(),
                name: r.name || '',
                description: r.description,
                active: r.active ?? true,
            })) || [],
            departmentData: user.departmentId ? {
                id: user.departmentId._id?.toString() || user.departmentId.id || user.departmentId.toString(),
                name: user.departmentId.name || '',
                active: user.departmentId.active ?? true,
            } : undefined,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }));
    }

    @Query(() => [UserDetailType], {
        name: 'usersByBusinessUnit',
        description: 'Get all users for a specific business unit with detailed information',
    })
    async getUsersByBusinessUnit(
        @Args('businessUnitId', { type: () => ID }) businessUnitId: string
    ): Promise<UserDetailType[]> {
        const users = await this.getUserUseCase.executeGetAll();

        // Filter users by business unit
        const filteredUsers = users.filter(
            (user: any) => {
                const busUnitId = user.businessUnitId?._id?.toString() || user.businessUnitId?.toString();
                return busUnitId === businessUnitId;
            }
        );

        return filteredUsers.map(user => ({
            id: user._id?.toString() || user.id,
            username: user.username,
            email: user.email,
            clock: user.clock,
            authorized: user.authorized,
            supervisor: user.supervisor ? {
                id: user.supervisor._id?.toString() || user.supervisor.id,
                username: user.supervisor.username,
                email: user.supervisor.email,
                clock: user.supervisor.clock,
                active: user.supervisor.active,
                authorized: user.supervisor.authorized,
                requiresPasswordChange: user.supervisor.requiresPasswordChange,
            } : undefined,
            active: user.active,
            requiresPasswordChange: user.requiresPasswordChange,
            businessUnit: user.businessUnitId ? {
                id: user.businessUnitId._id?.toString() || user.businessUnitId.id || user.businessUnitId.toString(),
                name: user.businessUnitId.name || '',
                active: user.businessUnitId.active ?? true,
            } : undefined,
            toolsData: user.tools?.map(t => ({
                id: t._id?.toString() || t.id || t.toString(),
                title: t.title || '',
                link: t.link || '',
                toolMode: t.toolMode || [],
                active: t.active ?? true,
                businessUnit: t.businessUnitId ? {
                    id: t.businessUnitId._id?.toString() || t.businessUnitId.id || t.businessUnitId.toString(),
                    name: t.businessUnitId.name || '',
                    active: t.businessUnitId.active ?? true,
                } : undefined,
            })) || [],
            rolesData: user.roleIds?.map(r => ({
                id: r._id?.toString() || r.id || r.toString(),
                name: r.name || '',
                description: r.description,
                active: r.active ?? true,
            })) || [],
            departmentData: user.departmentId ? {
                id: user.departmentId._id?.toString() || user.departmentId.id || user.departmentId.toString(),
                name: user.departmentId.name || '',
                active: user.departmentId.active ?? true,
            } : undefined,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }));
    }
}
