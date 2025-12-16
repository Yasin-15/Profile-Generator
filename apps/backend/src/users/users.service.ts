import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async create(createUserDto: any): Promise<User> {
        const createdUser = new this.userModel(createUserDto);
        return createdUser.save();
    }

    async findOneByEmail(email: string): Promise<User | undefined> {
        const user = await this.userModel.findOne({ email }).exec();
        return user || undefined;
    }

    async findOneById(id: string): Promise<User | undefined> {
        const user = await this.userModel.findById(id).exec();
        return user || undefined;
    }
}
