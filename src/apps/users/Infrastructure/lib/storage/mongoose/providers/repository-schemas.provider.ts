import * as schema from '../schemas';

export const MongooseSchemas = [
    { name: schema.BusinessUnit.name, schema: schema.BusinessUnitSchema },
    { name: schema.Department.name, schema: schema.DepartmentSchema },
    { name: schema.Role.name, schema: schema.RoleSchema },
    { name: schema.Tool.name, schema: schema.ToolSchema },
    { name: schema.User.name, schema: schema.UserSchema },
    { name: schema.UserSecurity.name, schema: schema.UserSecuritySchema },
    { name: schema.UserSession.name, schema: schema.UserSessionSchema },
    { name: schema.Shift.name, schema: schema.ShiftSchema },
    { name: schema.ToolTemplate.name, schema: schema.ToolTemplateSchema },
    { name: schema.Notification.name, schema: schema.NotificationSchema },
    { name: schema.Image.name, schema: schema.ImageSchema },
]; 
