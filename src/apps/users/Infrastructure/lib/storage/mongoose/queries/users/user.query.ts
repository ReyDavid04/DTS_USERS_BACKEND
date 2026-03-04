import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, ToolTemplate } from '../../schemas';
import { IUserRepository, IUserSecurityRepository, IUserSessionRepository } from 'src/apps/users/Domain';
import { BcryptService, BCRYPT_SERVICE } from '../../../../bcrypt';
import { USER_SECURITY_REPO, USER_SESSION_REPO } from 'src/apps/users/Application/tokens';

@Injectable()
export class UserQuery implements IUserRepository {
    constructor(
        @InjectModel(User.name) private readonly userModel: Model<User>,
        @InjectModel(ToolTemplate.name) private readonly toolTemplateModel: Model<ToolTemplate>,
        @Inject(USER_SECURITY_REPO) private readonly userSecurityQuery: IUserSecurityRepository,
        @Inject(USER_SESSION_REPO) private readonly userSessionQuery: IUserSessionRepository,
        @Inject(BCRYPT_SERVICE) private readonly bcryptService: BcryptService
    ) { }

    async create(data: any): Promise<any> {
        // Remover password del objeto de usuario (no se almacena en User)
        const { password, ...userData } = data;
        
        // Create user
        const user = await this.userModel.create(userData);
        
        // Hash password and create security record if password provided
        if (password) {
            const passwordHash = await this.bcryptService.hash(password, 10);
            await this.userSecurityQuery.create(
                new Types.ObjectId(user._id),
                passwordHash
            );
        }
        
        return user;
    }

    async findAll(filters?: { page?: number; limit?: number; username?: string; clock?: number }): Promise<any> {
        const page = filters?.page ?? 0;
        const limit = filters?.limit ?? 10;
        const skip = page * limit;

        // Construir filtro con condiciones
        const query: any = { active: true };

        if (filters?.username) {
            query.username = { $regex: filters.username, $options: 'i' };
        }

        if (filters?.clock !== undefined && filters.clock !== null) {
            query.clock = filters.clock;
        }

        // Ejecutar queries en paralelo
        const [users, total] = await Promise.all([
            this.userModel
                .find(query)
                .skip(skip)
                .limit(limit)
                .populate('businessUnitId', 'name active')
                .populate('roleIds', 'name description active')
                .populate('departmentId', 'name active')
                .populate('supervisor', 'username email')
                .populate({
                    path: 'tools',
                    select: 'title link toolMode active businessUnitId',
                    populate: {
                        path: 'businessUnitId',
                        select: 'name active'
                    }
                })
                .lean(),
            this.userModel.countDocuments(query)
        ]);

        const totalPages = Math.ceil(total / limit);

        return {
            total,
            page,
            limit,
            totalPages,
            users: users
        };
    }

    findById(userId: string): any {
        return this.userModel
            .findById(userId)
            .populate('businessUnitId', 'name active')
            .populate('roleIds', 'name description active')
            .populate('departmentId', 'name active')
            .populate('supervisor', 'username email')
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
    }

    findByEmail(email: string): any {
        return this.userModel
            .findOne({ email, active: true })
            .populate('businessUnitId', 'name active')
            .populate('roleIds', 'name description active')
            .populate('departmentId', 'name active')
            .populate('supervisor', 'username email')
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
    }

    findByClock(clock: number): any {
        return this.userModel
            .findOne({ clock, active: true })
            .populate('businessUnitId', 'name active')
            .populate('roleIds', 'name description active')
            .populate('departmentId', 'name active')
            .populate('supervisor', 'username email clock')
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
    }

    findByIdWithRelations(userId: string): any {
        return this.userModel
            .findById(userId)
            .populate('businessUnitId', 'name active')
            .populate('roleIds', 'name description active')
            .populate('departmentId', 'name active')
            .populate('supervisor', 'username email')
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
    }

    update(userId: string, data: any): any {
        return this.userModel.findByIdAndUpdate(
            userId,
            { $set: data },
            { new: true }
        )
        .populate('businessUnitId', 'name active')
        .populate('roleIds', 'name description active')
        .populate('departmentId', 'name active')
        .populate('supervisor', 'username email')
        .populate({
            path: 'tools',
            select: 'title link toolMode active businessUnitId',
            populate: {
                path: 'businessUnitId',
                select: 'name active'
            }
        })
        .lean();
    }

    disable(userId: string): any {
        return this.userModel.findByIdAndUpdate(
            userId,
            { $set: { active: false } },
            { new: true }
        )
        .populate('businessUnitId', 'name active')
        .populate('roleIds', 'name description active')
        .populate('departmentId', 'name active')
        .populate('supervisor', 'username email')
        .populate({
            path: 'tools',
            select: 'title link toolMode active businessUnitId',
            populate: {
                path: 'businessUnitId',
                select: 'name active'
            }
        })
        .lean();
    }

    /**
     * Aplica un ToolTemplate a un usuario
     * Agrega solo tools que no existan
     */
    async applyToolTemplate(userId: string,toolTemplateId: string): Promise<any> {
        const template = await this.toolTemplateModel
            .findById(toolTemplateId)
            .select('tools')
            .lean();

        if (!template) {
            throw new NotFoundException('Tool template not found');
        }

        return this.userModel.findByIdAndUpdate(
            userId,
            {
                $addToSet: {
                    tools: { $each: template.tools }
                }
            },
            { new: true }
        )
        .populate('businessUnitId', 'name active')
        .populate('roleIds', 'name description active')
        .populate('departmentId', 'name active')
        .populate('supervisor', 'username email')
        .populate({
            path: 'tools',
            select: 'title link toolMode active businessUnitId',
            populate: {
                path: 'businessUnitId',
                select: 'name active'
            }
        })
        .lean();
    }

    /**
     * Obtiene todas las tools de un usuario
     * @param userId ID del usuario
     */
    async getUserTools(userId: string): Promise<any[]> {
        const user = await this.userModel
            .findById(userId)
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
        
        return user?.tools || [];
    }

    /**
     * Obtiene las tools de un usuario filtradas por unidad de negocio
     * @param userId ID del usuario
     * @param businessUnitId ID de la unidad de negocio
     */
    async getUserToolsByBusinessUnit(userId: string, businessUnitId: string): Promise<any[]> {
        const user = await this.userModel
            .findById(userId)
            .populate({
                path: 'tools',
                match: { businessUnitId: new Types.ObjectId(businessUnitId) },
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();

        return user?.tools || [];
    }

    async findByIds(ids: string[]): Promise<any[]> {
        const objectIds = ids.map(id => new Types.ObjectId(id));
        return this.userModel
            .find({ _id: { $in: objectIds }, active: true })
            .populate('businessUnitId')
            .populate('roleIds')
            .populate('departmentId')
            .populate('supervisor', 'username email')
            .lean();
    }

    async findByBusinessUnitId(businessUnitId: string, filter: Record<string, any> = { active: true }): Promise<any[]> {
        const queryFilter = { ...filter, businessUnitId: new Types.ObjectId(businessUnitId) };
        return this.userModel
            .find(queryFilter)
            .populate('businessUnitId', 'name active')
            .populate('roleIds', 'name description active')
            .populate('departmentId', 'name active')
            .populate('supervisor', 'username email')
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
    }

    async findByDepartmentId(departmentId: string, filter: Record<string, any> = { active: true }): Promise<any[]> {
        const queryFilter = { ...filter, departmentId: new Types.ObjectId(departmentId) };
        return this.userModel
            .find(queryFilter)
            .populate('businessUnitId', 'name active')
            .populate('roleIds', 'name description active')
            .populate('departmentId', 'name active')
            .populate('supervisor', 'username email')
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
    }

    async findByRoleId(roleId: string, filter: Record<string, any> = { active: true }): Promise<any[]> {
        const queryFilter = { ...filter, roleIds: new Types.ObjectId(roleId) };
        return this.userModel
            .find(queryFilter)
            .populate('businessUnitId', 'name active')
            .populate('roleIds', 'name description active')
            .populate('departmentId', 'name active')
            .populate('supervisor', 'username email')
            .populate({
                path: 'tools',
                select: 'title link toolMode active businessUnitId',
                populate: {
                    path: 'businessUnitId',
                    select: 'name active'
                }
            })
            .lean();
    }

    /**
     * Agrega herramientas a un usuario
     * Solo agrega las tools que el usuario no tiene (ignora duplicados)
     * @param userId ID del usuario
     * @param toolIds Array de IDs de herramientas a agregar
     */
    async addToolsToUser(userId: string, toolIds: string[]): Promise<any> {
        const toolObjectIds = toolIds.map(id => new Types.ObjectId(id));
        
        const updatedUser = await this.userModel.findByIdAndUpdate(
            userId,
            {
                $addToSet: {
                    tools: { $each: toolObjectIds }
                }
            },
            { new: true }
        )
        .populate({
            path: 'tools',
            select: 'title link toolMode active businessUnitId',
            populate: {
                path: 'businessUnitId',
                select: 'name active'
            }
        })
        .populate('businessUnitId', 'name active')
        .populate('roleIds', 'name description active')
        .populate('departmentId', 'name active')
        .populate('supervisor', 'username email')
        .lean();

        if (!updatedUser) {
            throw new NotFoundException('User not found');
        }

        return updatedUser;
    }

    /**
     * Quita herramientas de un usuario
     * @param userId ID del usuario
     * @param toolIds Array de IDs de herramientas a quitar
     */
    async removeToolsFromUser(userId: string, toolIds: string[]): Promise<any> {
        const toolObjectIds = toolIds.map(id => new Types.ObjectId(id));
        
        const updatedUser = await this.userModel.findByIdAndUpdate(
            userId,
            {
                $pull: {
                    tools: { $in: toolObjectIds }
                }
            },
            { new: true }
        )
        .populate({
            path: 'tools',
            select: 'title link toolMode active businessUnitId',
            populate: {
                path: 'businessUnitId',
                select: 'name active'
            }
        })
        .populate('businessUnitId', 'name active')
        .populate('roleIds', 'name description active')
        .populate('departmentId', 'name active')
        .populate('supervisor', 'username email')
        .lean();

        if (!updatedUser) {
            throw new NotFoundException('User not found');
        }

        return updatedUser;
    }
}