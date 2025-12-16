import { Model } from 'mongoose';
import { Template, TemplateDocument } from './schemas/template.schema';
export declare class TemplatesService {
    private templateModel;
    constructor(templateModel: Model<TemplateDocument>);
    create(createTemplateDto: any): Promise<Template>;
    findAll(): Promise<Template[]>;
}
