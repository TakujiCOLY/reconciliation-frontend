export interface TokenPayload {

    sub: string;

    exp: number;

    iat: number;

    roles: string[];

    userId: number;

    permissions: string[];
}