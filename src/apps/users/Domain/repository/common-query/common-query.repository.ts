export interface ICommonQueryRepo<T = any> {
    create(data: Partial<T>): Promise<T>;
    findAll(filter?: Record<string, any>): Promise<T[]>;
    findById(id: string): Promise<T | null>;
    update(id: string, data: Partial<T>): Promise<T | null>;
    disable(id: string): Promise<T | null>;
}