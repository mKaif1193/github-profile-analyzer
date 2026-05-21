export type GitHubUser = {
    login: string;
    name: string | null;
    avatar_url: string;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    html_url: string;
    created_at: string;
};

export type GitHubRepo = {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    updated_at: string;
};

export function validateGithubUsername(username: string) {
    const cleanUsername = username.trim();

    if (!cleanUsername) {
        return "Please enter a GitHub username.";
    }

    if (cleanUsername.length > 39) {
        return "GitHub username cannot be longer than 39 characters.";
    }

    if (!/^[a-zA-Z0-9-]+$/.test(cleanUsername)) {
        return "Username can only contain letters, numbers, and hyphens.";
    }

    if (cleanUsername.startsWith("-") || cleanUsername.endsWith("-")) {
        return "Username cannot start or end with a hyphen.";
    }

    return "";
}

const BASE_URL = process.env.NEXT_PUBLIC_GITHUB_API;

async function fetchWithTimeout(url: string, timeout = 8000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            signal: controller.signal,
        });

        if (response.status === 404) {
            throw new Error("GitHub user not found.");
        }

        if (response.status === 403) {
            throw new Error("GitHub API rate limit reached. Please try again later.");
        }

        if (!response.ok) {
            throw new Error("Something went wrong while fetching data.");
        }

        return response.json();
    } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
            throw new Error("GitHub API is taking too long. Please try again.");
        }

        throw error;
    } finally {
        clearTimeout(timer);
    }
}

export async function getGithubProfile(username: string) {
    const cleanUsername = username.trim();

    const user = await fetchWithTimeout(
        `${BASE_URL}/${cleanUsername}`
    );

    const repos = await fetchWithTimeout(
        `${BASE_URL}/${cleanUsername}/repos?sort=updated&per_page=100`
    );

    return {
        user: user as GitHubUser,
        repos: repos as GitHubRepo[],
    };
}

export function getTopLanguages(repos: GitHubRepo[]) {
    const languageCount: Record<string, number> = {};

    repos.forEach((repo) => {
        if (repo.language) {
            languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
        }
    });

    return Object.entries(languageCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
}