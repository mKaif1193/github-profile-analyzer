"use client";
import { useState } from "react";
import {
  getGithubProfile,
  getTopLanguages,
  GitHubRepo,
  GitHubUser,
  validateGithubUsername,
} from "@/lib/github";

export default function Home() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [repoSearch, setRepoSearch] = useState("");

  async function handleSearch() {
    setError("");
    setUser(null);
    setRepos([]);

    const validationError = validateGithubUsername(username);

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);
      const data = await getGithubProfile(username);
      setUser(data.user);
      setRepos(data.repos);
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Unexpected error occurred.");
      }
    } finally {
      setLoading(false);
    }
  }

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(repoSearch.toLowerCase())
  );

  const topLanguages = getTopLanguages(repos);

  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <section className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">GitHub Profile Analyzer</h1>
          <p className="text-gray-400">
            Search any GitHub username and analyze their profile, repositories,
            and top languages.
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 mb-8">
          <div className="flex flex-col md:flex-row gap-3">
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="Enter GitHub username, e.g. mKaif1193"
              className="flex-1 px-4 py-3 rounded-xl bg-gray-950 border border-gray-700 outline-none focus:border-blue-500"
            />

            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 disabled:cursor-not-allowed font-medium"
            >
              {loading ? "Searching..." : "Analyze"}
            </button>
          </div>

          {error && (
            <p className="mt-4 text-red-400 bg-red-950/40 border border-red-900 rounded-xl px-4 py-3">
              {error}
            </p>
          )}
        </div>

        {loading && (
          <div className="text-center text-gray-400">
            Fetching GitHub data...
          </div>
        )}

        {user && !loading && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-28 h-28 rounded-full mx-auto mb-4"
              />

              <h2 className="text-2xl font-bold text-center">
                {user.name || user.login}
              </h2>

              <p className="text-gray-400 text-center">@{user.login}</p>

              {user.bio && (
                <p className="text-gray-300 text-center mt-4">{user.bio}</p>
              )}

              <div className="grid grid-cols-3 gap-3 mt-6 text-center">
                <div>
                  <p className="font-bold">{user.public_repos}</p>
                  <p className="text-sm text-gray-400">Repos</p>
                </div>

                <div>
                  <p className="font-bold">{user.followers}</p>
                  <p className="text-sm text-gray-400">Followers</p>
                </div>

                <div>
                  <p className="font-bold">{user.following}</p>
                  <p className="text-sm text-gray-400">Following</p>
                </div>
              </div>

              <a
                href={user.html_url}
                target="_blank"
                className="block text-center mt-6 bg-gray-800 hover:bg-gray-700 rounded-xl py-3"
              >
                View GitHub Profile
              </a>
            </div>

            <div className="md:col-span-2 space-y-6">
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <h3 className="text-xl font-bold mb-4">Top Languages</h3>

                {topLanguages.length === 0 ? (
                  <p className="text-gray-400">
                    No programming languages found in public repositories.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {topLanguages.map(([language, count]) => (
                      <div
                        key={language}
                        className="flex justify-between bg-gray-950 rounded-xl px-4 py-3"
                      >
                        <span>{language}</span>
                        <span className="text-gray-400">{count} repos</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                  <h3 className="text-xl font-bold">Repositories</h3>

                  <input
                    value={repoSearch}
                    onChange={(e) => setRepoSearch(e.target.value)}
                    placeholder="Filter repos..."
                    className="px-4 py-2 rounded-xl bg-gray-950 border border-gray-700 outline-none focus:border-blue-500"
                  />
                </div>

                {repos.length === 0 ? (
                  <p className="text-gray-400">
                    This user has no public repositories.
                  </p>
                ) : filteredRepos.length === 0 ? (
                  <p className="text-gray-400">
                    No repositories match your search.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {filteredRepos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        className="block bg-gray-950 border border-gray-800 hover:border-blue-600 rounded-xl p-4"
                      >
                        <div className="flex justify-between gap-4">
                          <h4 className="font-bold">{repo.name}</h4>
                          <span className="text-yellow-400">
                            ⭐ {repo.stargazers_count}
                          </span>
                        </div>

                        <p className="text-gray-400 mt-2">
                          {repo.description || "No description provided."}
                        </p>

                        <div className="flex gap-4 mt-3 text-sm text-gray-500">
                          <span>{repo.language || "Unknown language"}</span>
                          <span>Forks: {repo.forks_count}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}