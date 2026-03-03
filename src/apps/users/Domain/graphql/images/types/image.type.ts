import { Field, ObjectType, ID } from '@nestjs/graphql';

@ObjectType()
export class ImageType {
    @Field(() => ID)
    id: string;

    @Field(() => String, { description: 'Base64 encoded image data' })
    base64Data: string;

    @Field(() => String, { description: 'MIME type of the image' })
    mimeType: string;

    @Field(() => String, { description: 'File name of the image' })
    fileName: string;

    @Field(() => String, { nullable: true, description: 'Description of the image' })
    description?: string;

    @Field(() => ID, { nullable: true, description: 'User ID who uploaded the image' })
    uploadedBy?: string;

    @Field(() => Boolean, { description: 'Active status' })
    active: boolean;

    @Field(() => Date, { description: 'Creation date' })
    createdAt: Date;

    @Field(() => Date, { description: 'Last update date' })
    updatedAt: Date;
}
