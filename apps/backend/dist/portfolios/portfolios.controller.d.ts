import { PortfoliosService } from './portfolios.service';
export declare class PortfoliosController {
    private readonly portfoliosService;
    constructor(portfoliosService: PortfoliosService);
    create(req: any, createPortfolioDto: any): Promise<import("./schemas/portfolio.schema").Portfolio>;
    findOneBySlug(slug: string): Promise<import("./schemas/portfolio.schema").Portfolio>;
    findAll(req: any): Promise<import("./schemas/portfolio.schema").Portfolio[]>;
    findOne(id: string): Promise<import("./schemas/portfolio.schema").Portfolio>;
    update(id: string, updatePortfolioDto: any): Promise<import("./schemas/portfolio.schema").Portfolio>;
    remove(id: string): Promise<import("./schemas/portfolio.schema").Portfolio>;
}
