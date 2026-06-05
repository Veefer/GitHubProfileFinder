export interface UserProperties {
    name: string | null;
    login: string;
    avatarUrl: string;
    bio: string | null;
    publicRepos: number;
}

export class User {

    public readonly name: string;
    public readonly login: string;
    public readonly avatarUrl: string;
    public readonly bio: string;
    public readonly publicRepos: number;

    constructor(properties: UserProperties) {
        this.name = properties.name || properties.login;
        this.login = properties.login;
        this.avatarUrl = properties.avatarUrl;
        this.bio = this.validateBio(properties.bio);
        this.publicRepos = properties.publicRepos || 0;
    }

    private validateBio(bio: string | null): string {
        if (!bio || bio.trim() === "") {
            return "Este usuario no tiene una biografía disponible.";
        }
        return bio;
    }
}