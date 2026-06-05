import { User, UserProperties } from "../domain/User.js";

interface GitHubUserDTO {
    name: string | null;
    login: string;
    avatar_url: string;
    bio: string | null;
    public_repos: number;
}

export class GitHubRepository {

    private readonly baseUrl: string = "https://api.github.com/users";

    async getProfile(userName: string): Promise<User> {

        const response = await fetch(`${this.baseUrl}/${userName}`);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Usuario no encontrado");
            }
            throw new Error("Error al conectar con GitHub");
        }

        const data: GitHubUserDTO = await response.json();

        const userProperties: UserProperties = {
            name: data.name,
            login: data.login,
            avatarUrl: data.avatar_url,
            bio: data.bio,
            publicRepos: data.public_repos

        }

        return new User(userProperties);

    }

}