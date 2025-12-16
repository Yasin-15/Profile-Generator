import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
export declare class UsersService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    create(createUserDto: any): Promise<User>;
    findOneByEmail(email: string): Promise<User | undefined>;
    findOneById(id: string): Promise<User | undefined>;
}
