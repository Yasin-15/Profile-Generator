import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

export type PortfolioDocument = Portfolio & Document;

@Schema({ timestamps: true })
export class Portfolio {
    @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
    userId: string;

    @Prop({ required: true })
    title: string;

    @Prop()
    description: string;

    @Prop({ required: true, unique: true })
    slug: string;

    @Prop({ default: false })
    isPublic: boolean;

    @Prop()
    templateId: string;

    @Prop({ type: Object })
    content: any;
}

export const PortfolioSchema = SchemaFactory.createForClass(Portfolio);
