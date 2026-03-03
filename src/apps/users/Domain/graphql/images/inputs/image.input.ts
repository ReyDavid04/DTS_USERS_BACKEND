import { InputType, Field, ID } from '@nestjs/graphql';
import { IsOptional, IsString, IsNotEmpty, IsBoolean } from 'class-validator';

@InputType()
export class CreateImageInput {
    @Field(() => String, { description: 'Base64 encoded image data' })
    @IsNotEmpty()
    @IsString()
    base64Data: string;

    @Field(() => String, { description: 'MIME type of the image' })
    @IsNotEmpty()
    @IsString()
    mimeType: string;

    @Field(() => String, { description: 'File name of the image' })
    @IsNotEmpty()
    @IsString()
    fileName: string;

    @Field(() => String, { nullable: true, description: 'Description of the image' })
    @IsOptional()
    @IsString()
    description?: string;

    @Field(() => ID, { nullable: true, description: 'User ID who uploaded the image' })
    @IsOptional()
    @IsString()
    uploadedBy?: string;
}

@InputType()
export class UpdateImageInput {
    @Field(() => String, { nullable: true, description: 'Base64 encoded image data' })
    @IsOptional()
    @IsString()
    base64Data?: string;

    @Field(() => String, { nullable: true, description: 'MIME type of the image' })
    @IsOptional()
    @IsString()
    mimeType?: string;

    @Field(() => String, { nullable: true, description: 'File name of the image' })
    @IsOptional()
    @IsString()
    fileName?: string;

    @Field(() => String, { nullable: true, description: 'Description of the image' })
    @IsOptional()
    @IsString()
    description?: string;

    @Field(() => Boolean, { nullable: true, description: 'Active status' })
    @IsOptional()
    @IsBoolean()
    active?: boolean;
}

@InputType()
export class ImageFilterInput {
    @Field(() => ID, { nullable: true, description: 'Filter by user ID (uploaded by)' })
    @IsOptional()
    @IsString()
    uploadedBy?: string;

    @Field(() => Boolean, { nullable: true, description: 'Filter by active status' })
    @IsOptional()
    @IsBoolean()
    active?: boolean;

    @Field(() => String, { nullable: true, description: 'Filter by MIME type' })
    @IsOptional()
    @IsString()
    mimeType?: string;
}
