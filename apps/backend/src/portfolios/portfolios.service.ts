import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Portfolio, PortfolioDocument } from './schemas/portfolio.schema';

@Injectable()
export class PortfoliosService {
    constructor(
        @InjectModel(Portfolio.name) private portfolioModel: Model<PortfolioDocument>,
    ) { }

    async create(createPortfolioDto: any, userId: string): Promise<Portfolio> {
        const newPortfolio = new this.portfolioModel({
            ...createPortfolioDto,
            userId,
        });
        return newPortfolio.save();
    }

    async findAll(userId: string): Promise<Portfolio[]> {
        return this.portfolioModel.find({ userId }).exec();
    }

    async findOneBySlug(slug: string): Promise<Portfolio> {
        const portfolio = await this.portfolioModel.findOne({ slug, isPublic: true }).populate('templateId').exec();
        if (!portfolio) {
            throw new NotFoundException(`Portfolio with slug ${slug} not found`);
        }
        return portfolio;
    }

    async findOne(id: string): Promise<Portfolio> {
        const portfolio = await this.portfolioModel.findById(id).populate('templateId').exec();
        if (!portfolio) {
            throw new NotFoundException(`Portfolio with ID ${id} not found`);
        }
        return portfolio;
    }

    async update(id: string, updatePortfolioDto: any): Promise<Portfolio> {
        const existingPortfolio = await this.portfolioModel
            .findByIdAndUpdate(id, updatePortfolioDto, { new: true })
            .exec();
        if (!existingPortfolio) {
            throw new NotFoundException(`Portfolio with ID ${id} not found`);
        }
        return existingPortfolio;
    }

    async remove(id: string): Promise<Portfolio> {
        const deletedPortfolio = await this.portfolioModel.findByIdAndDelete(id).exec();
        if (!deletedPortfolio) {
            throw new NotFoundException(`Portfolio with ID ${id} not found`);
        }
        return deletedPortfolio;
    }
}
