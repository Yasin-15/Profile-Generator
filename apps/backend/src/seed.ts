import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TemplatesService } from './templates/templates.service';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const templatesService = app.get(TemplatesService);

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
            } else {
                console.log(`Template ${template.name} already exists.`);
            }
        } catch (error) {
            console.error(`Error creating template ${template.name}:`, error);
        }
    }

    await app.close();
}

bootstrap();
