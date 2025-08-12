export type User = {
    id: number;
    name: string;
    email: string;
    password_hash: string;
}
export type Screens = {
    id: number;
    name: string;
}
export type UserPermissions = {
    user : User;
    list_screens: Screens[];
}
