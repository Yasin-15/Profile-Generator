import { TemplatesService } from './templates.service';
export declare class TemplatesController {
    private readonly templatesService;
    constructor(templatesService: TemplatesService);
    create(createTemplateDto: any): Promise<import("./schemas/template.schema").Template>;
    findAll(): Promise<import("./schemas/template.schema").Template[]>;
}
