"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortfoliosService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const portfolio_schema_1 = require("./schemas/portfolio.schema");
let PortfoliosService = class PortfoliosService {
    portfolioModel;
    constructor(portfolioModel) {
        this.portfolioModel = portfolioModel;
    }
    async create(createPortfolioDto, userId) {
        const newPortfolio = new this.portfolioModel({
            ...createPortfolioDto,
            userId,
        });
        return newPortfolio.save();
    }
    async findAll(userId) {
        return this.portfolioModel.find({ userId }).exec();
    }
    async findOneBySlug(slug) {
        const portfolio = await this.portfolioModel.findOne({ slug, isPublic: true }).populate('templateId').exec();
        if (!portfolio) {
            throw new common_1.NotFoundException(`Portfolio with slug ${slug} not found`);
        }
        return portfolio;
    }
    async findOne(id) {
        const portfolio = await this.portfolioModel.findById(id).populate('templateId').exec();
        if (!portfolio) {
            throw new common_1.NotFoundException(`Portfolio with ID ${id} not found`);
        }
        return portfolio;
    }
    async update(id, updatePortfolioDto) {
        const existingPortfolio = await this.portfolioModel
            .findByIdAndUpdate(id, updatePortfolioDto, { new: true })
            .exec();
        if (!existingPortfolio) {
            throw new common_1.NotFoundException(`Portfolio with ID ${id} not found`);
        }
        return existingPortfolio;
    }
    async remove(id) {
        const deletedPortfolio = await this.portfolioModel.findByIdAndDelete(id).exec();
        if (!deletedPortfolio) {
            throw new common_1.NotFoundException(`Portfolio with ID ${id} not found`);
        }
        return deletedPortfolio;
    }
};
exports.PortfoliosService = PortfoliosService;
exports.PortfoliosService = PortfoliosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(portfolio_schema_1.Portfolio.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], PortfoliosService);
//# sourceMappingURL=portfolios.service.js.map