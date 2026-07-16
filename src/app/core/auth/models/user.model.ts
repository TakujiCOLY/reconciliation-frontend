export interface User {
    id: number;
    username: string;
    nom: string;
    prenom: string;
    email: string;
    directionCode: string;
    directionNom: string;
    departementCode: string;
    departementNom: string;
    roles: string[];
    permissions: string[];
    status: String;
}