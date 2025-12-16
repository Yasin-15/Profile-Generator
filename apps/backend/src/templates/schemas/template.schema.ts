import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TemplateDocument = Template & Document;

@Schema({ timestamps: true })
export class Template {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    code: string;

    @Prop()
    thumbnail: string;

    @Prop({ type: Object, default: {} })
    config: any;
}

export const TemplateSchema = SchemaFactory.createForClass(Template);
