"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const templates_service_1 = require("./templates/templates.service");
async function bootstrap() {
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const templatesService = app.get(templates_service_1.TemplatesService);
    const templates = [
        {
            name: 'Modern',
            code: 'modern',
            thumbnail: '/templates/modern.png',
            config: {
                layout: 'grid',
                theme: 'dark',
            },
        },
        {
            name: 'Classic',
            code: 'classic',
            thumbnail: '/templates/classic.png',
            config: {
                layout: 'list',
                theme: 'light',
            },
        },
    ];
    for (const template of templates) {
        try {
            const existing = await templatesService.findAll();
            const found = existing.find((t) => t.code === template.code);
            if (!found) {
                await templatesService.create(template);
                console.log(`Template ${template.name} created.`);
            }
            else {
                console.log(`Template ${template.name} already exists.`);
            }
        }
        catch (error) {
            console.error(`Error creating template ${template.name}:`, error);
        }
    }
    await app.close();
}
bootstrap();
//# sourceMappingURL=seed.js.map