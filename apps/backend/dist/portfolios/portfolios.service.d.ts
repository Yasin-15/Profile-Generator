import { Model } from 'mongoose';
import { Portfolio, PortfolioDocument } from './schemas/portfolio.schema';
export declare class PortfoliosService {
    private portfolioModel;
    constructor(portfolioModel: Model<PortfolioDocument>);
    create(createPortfolioDto: any, userId: string): Promise<Portfolio>;
    findAll(userId: string): Promise<Portfolio[]>;
    findOneBySlug(slug: string): Promise<Portfolio>;
    findOne(id: string): Promise<Portfolio>;
    update(id: string, updatePortfolioDto: any): Promise<Portfolio>;
    remove(id: string): Promise<Portfolio>;
}
