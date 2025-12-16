export interface User {
    id: string;
    email: string;
    username: string;
}

export interface Portfolio {
    id: string;
    userId: string;
    title: string;
    content: any; // To be defined with stricter types later
}
