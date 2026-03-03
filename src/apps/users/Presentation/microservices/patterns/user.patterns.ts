export const USER_PATTERNS = {
  // User CRUD
  CREATE_USER: 'user.create',
  GET_USER: 'user.get',
  GET_ALL_USERS: 'user.getAll',
  GET_USERS_BY_IDS: 'user.getByIds',
  GET_USERS_BY_BUSINESS_UNIT: 'user.getByBusinessUnit',
  GET_USERS_BY_DEPARTMENT: 'user.getByDepartment',
  GET_USERS_BY_ROLE: 'user.getByRole',
  UPDATE_USER: 'user.update',
  DELETE_USER: 'user.delete',

  // User Tools
  APPLY_TOOL_TEMPLATE: 'user.applyToolTemplate',

  // User Profile Image
  UPDATE_PROFILE_IMAGE: 'user.updateProfileImage',
  REMOVE_PROFILE_IMAGE: 'user.removeProfileImage',

  // User Password
  CHANGE_PASSWORD: 'user.changePassword',

  // Health Check
  HEALTH_CHECK: 'user.healthcheck',
} as const;

export type UserPattern = typeof USER_PATTERNS[keyof typeof USER_PATTERNS];
