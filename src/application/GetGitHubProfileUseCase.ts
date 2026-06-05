import { User } from "../domain/User.js";
import { GitHubRepository } from "../adapters/GitHubRepository.js";

export class GetGitHubProfileUseCase {

    private repository: GitHubRepository;

    constructor(repository: GitHubRepository) {
        this.repository = repository;
    }

    async execute(username: string): Promise<User> {
        if (!username || username.trim() === "") {
            throw new Error("Username is required");
        }

        return await this.repository.getProfile(username);
    }

}