export const IMAGE_PATTERNS = {
  // Image CRUD
  CREATE_IMAGE: 'image.create',
  GET_IMAGE: 'image.get',
  GET_ALL_IMAGES: 'image.getAll',
  GET_IMAGES_BY_USER: 'image.getByUser',
  UPDATE_IMAGE: 'image.update',
  DELETE_IMAGE: 'image.delete',
  HARD_DELETE_IMAGE: 'image.hardDelete',

  // Health Check
  HEALTH_CHECK: 'image.healthcheck',
} as const;

export type ImagePattern = typeof IMAGE_PATTERNS[keyof typeof IMAGE_PATTERNS];
