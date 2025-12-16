import { Document, Schema as MongooseSchema } from 'mongoose';
export type PortfolioDocument = Portfolio & Document;
export declare class Portfolio {
    userId: string;
    title: string;
    description: string;
    slug: string;
    isPublic: boolean;
    templateId: string;
    content: any;
}
export declare const PortfolioSchema: MongooseSchema<Portfolio, import("mongoose").Model<Portfolio, any, any, any, Document<unknown, any, Portfolio, any, import("mongoose").DefaultSchemaOptions> & Portfolio & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any, Portfolio>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Portfolio, Document<unknown, {}, Portfolio, {
    id: string;
}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    userId?: import("mongoose").SchemaDefinitionProperty<string, Portfolio, Document<unknown, {}, Portfolio, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    title?: import("mongoose").SchemaDefinitionProperty<string, Portfolio, Document<unknown, {}, Portfolio, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Portfolio, Document<unknown, {}, Portfolio, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    slug?: import("mongoose").SchemaDefinitionProperty<string, Portfolio, Document<unknown, {}, Portfolio, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isPublic?: import("mongoose").SchemaDefinitionProperty<boolean, Portfolio, Document<unknown, {}, Portfolio, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    templateId?: import("mongoose").SchemaDefinitionProperty<string, Portfolio, Document<unknown, {}, Portfolio, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    content?: import("mongoose").SchemaDefinitionProperty<any, Portfolio, Document<unknown, {}, Portfolio, {
        id: string;
    }, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & Omit<Portfolio & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Portfolio>;
