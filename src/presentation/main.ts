import { GitHubRepository } from "../adapters/GitHubRepository.js";
import { GetGitHubProfileUseCase } from "../application/GetGitHubProfileUseCase.js";
import { User } from "../domain/User.js";


const repository = new GitHubRepository();
const getGitHubProfileUseCase = new GetGitHubProfileUseCase(repository);

const searchBtn = document.getElementById("search-btn") as HTMLButtonElement;
const usernameInput = document.getElementById("username-input") as HTMLInputElement;
const resultContainer = document.getElementById("result-container") as HTMLDivElement;


async function handleSearch(): Promise<void> {

    const username = usernameInput.value;

    resultContainer.innerHTML = `<p class="loading-msg">Buscando a ${username}...</p>`;

    try {
        const user: User = await getGitHubProfileUseCase.execute(username);
        renderUserCard(user);
    } catch (error: any) {

        resultContainer.innerHTML = `<p class="error-msg">${error.message}</p>`;
    }

}

function renderUserCard(user: User): void {
    resultContainer.innerHTML = `
        <div class="user-card">
            <img src="${user.avatarUrl}" alt="Avatar de ${user.login}" class="avatar">
            <div class="user-info">
                <h2>${user.name}</h2>
                <p class="username">@${user.login}</p>
                <p class="bio">${user.bio}</p>
                <div class="stats">
                    <span><strong>Repositorios:</strong> ${user.publicRepos}</span>
                </div>
            </div>
        </div>
    `;
}

searchBtn.addEventListener("click", handleSearch);
usernameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter")
        handleSearch();
});