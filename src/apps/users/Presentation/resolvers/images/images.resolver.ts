import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { Injectable } from '@nestjs/common';
import { ImageType, CreateImageInput, UpdateImageInput, ImageFilterInput } from '../../../Domain/graphql/images';
import * as useCase from '../../../Application/usecases/collector/images';

@Resolver(() => ImageType)
@Injectable()
export class ImagesResolver {
    constructor(
        private readonly createImageUseCase: useCase.CreateImageUseCase,
        private readonly getImageUseCase: useCase.GetImageUseCase,
        private readonly updateImageUseCase: useCase.UpdateImageUseCase,
        private readonly deleteImageUseCase: useCase.DeleteImageUseCase,
    ) { }

    @Query(() => ImageType, {
        name: 'image',
        description: 'Get image by ID',
        nullable: true,
    })
    async getImage(@Args('id', { type: () => ID }) id: string): Promise<ImageType | null> {
        const image = await this.getImageUseCase.execute(id);

        if (!image) return null;

        return {
            id: image._id?.toString() || image.id,
            base64Data: image.base64Data,
            mimeType: image.mimeType,
            fileName: image.fileName,
            description: image.description,
            uploadedBy: image.uploadedBy?.toString(),
            active: image.active,
            createdAt: image.createdAt,
            updatedAt: image.updatedAt,
        };
    }

    @Query(() => [ImageType], {
        name: 'images',
        description: 'Get all images with optional filters',
    })
    async getAllImages(
        @Args('filter', { type: () => ImageFilterInput, nullable: true }) filter?: ImageFilterInput
    ): Promise<ImageType[]> {
        let images;

        if (filter?.uploadedBy) {
            images = await this.getImageUseCase.executeGetByUserId(filter.uploadedBy, filter);
        } else {
            images = await this.getImageUseCase.executeGetAll(filter);
        }

        return images.map(image => ({
            id: image._id?.toString() || image.id,
            base64Data: image.base64Data,
            mimeType: image.mimeType,
            fileName: image.fileName,
            description: image.description,
            uploadedBy: image.uploadedBy?.toString(),
            active: image.active,
            createdAt: image.createdAt,
            updatedAt: image.updatedAt,
        }));
    }

    @Query(() => [ImageType], {
        name: 'imagesByUser',
        description: 'Get all images uploaded by a specific user',
    })
    async getImagesByUser(
        @Args('userId', { type: () => ID }) userId: string
    ): Promise<ImageType[]> {
        const images = await this.getImageUseCase.executeGetByUserId(userId);

        return images.map(image => ({
            id: image._id?.toString() || image.id,
            base64Data: image.base64Data,
            mimeType: image.mimeType,
            fileName: image.fileName,
            description: image.description,
            uploadedBy: image.uploadedBy?.toString(),
            active: image.active,
            createdAt: image.createdAt,
            updatedAt: image.updatedAt,
        }));
    }

    @Mutation(() => ImageType, {
        name: 'createImage',
        description: 'Create a new image',
    })
    async createImage(
        @Args('input', { type: () => CreateImageInput }) input: CreateImageInput
    ): Promise<ImageType> {
        const image = await this.createImageUseCase.execute(input);

        return {
            id: image._id?.toString() || image.id,
            base64Data: image.base64Data,
            mimeType: image.mimeType,
            fileName: image.fileName,
            description: image.description,
            uploadedBy: image.uploadedBy?.toString(),
            active: image.active,
            createdAt: image.createdAt,
            updatedAt: image.updatedAt,
        };
    }

    @Mutation(() => ImageType, {
        name: 'updateImage',
        description: 'Update an existing image',
        nullable: true,
    })
    async updateImage(
        @Args('id', { type: () => ID }) id: string,
        @Args('input', { type: () => UpdateImageInput }) input: UpdateImageInput
    ): Promise<ImageType | null> {
        const image = await this.updateImageUseCase.execute(id, input);

        if (!image) return null;

        return {
            id: image._id?.toString() || image.id,
            base64Data: image.base64Data,
            mimeType: image.mimeType,
            fileName: image.fileName,
            description: image.description,
            uploadedBy: image.uploadedBy?.toString(),
            active: image.active,
            createdAt: image.createdAt,
            updatedAt: image.updatedAt,
        };
    }

    @Mutation(() => ImageType, {
        name: 'disableImage',
        description: 'Soft delete - disable an image',
        nullable: true,
    })
    async disableImage(
        @Args('id', { type: () => ID }) id: string
    ): Promise<ImageType | null> {
        const image = await this.deleteImageUseCase.execute(id);

        if (!image) return null;

        return {
            id: image._id?.toString() || image.id,
            base64Data: image.base64Data,
            mimeType: image.mimeType,
            fileName: image.fileName,
            description: image.description,
            uploadedBy: image.uploadedBy?.toString(),
            active: image.active,
            createdAt: image.createdAt,
            updatedAt: image.updatedAt,
        };
    }

    @Mutation(() => Boolean, {
        name: 'deleteImage',
        description: 'Hard delete - permanently delete an image',
    })
    async deleteImage(
        @Args('id', { type: () => ID }) id: string
    ): Promise<boolean> {
        return this.deleteImageUseCase.executeHardDelete(id);
    }
}
