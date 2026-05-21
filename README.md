# GitHub Profile Analyzer

A simple and useful GitHub Profile Analyzer built with Next.js, TypeScript and Tailwind CSS.

Users can search for any GitHub profile and view:

- Profile information
- Public repositories
- Most used languages
- Repository filtering
- Followers and following count
- Repository stars and forks

The project also properly handles:

- Invalid user input
- Slow API responses
- GitHub API errors
- Empty repository states

---

# Features

## User Search

Search for any public GitHub username.

---

## Profile Analysis

Displays:

- Avatar
- Name
- Username
- Bio
- Followers
- Following
- Public repositories
- GitHub profile link

---

## Repository Viewer

Shows:

- Repository name
- Description
- Stars
- Forks
- Main language

Includes repository filtering/search.

---

## Top Languages

Analyzes repositories and shows the most used programming languages.

---

## Error Handling

Handles:

- Empty username
- Invalid username format
- GitHub user not found
- API timeout
- API rate limit
- Empty repositories

---

# Tech Stack

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- GitHub REST API

---

# Getting Started

## 1. Clone the repository

```bash
git clone https://github.com/mKaif1193/github-profile-analyzer.git
```

---

## 2. Open the project

```bash
cd github-profile-analyzer
```

---

## 3. Install dependencies

```bash
npm install
```

---

## 4. Run the development server

```bash
npm run dev
```

---

## 5. Open in browser

Open:

```txt
http://localhost:3000
```

---

# GitHub API Used

This project uses the public GitHub REST API.

## Endpoints

```txt
GITHUB_API_BASE_URL/{username}
```

```txt
GITHUB_API_BASE_URL/{username}/repos
```

---

# Project Structure

```txt
src/
├── app/
│   └── page.tsx
│
├── lib/
│   └── github.ts
```

---

# Edge Cases Handled

## Invalid Input

The app validates usernames before making API requests.

Examples:

- Empty username
- Spaces
- Special characters
- Invalid formatting

---

## Slow API

The app uses request timeout handling with AbortController.

If the API takes too long, the user sees:

```txt
GitHub API is taking too long. Please try again.
```

---

## User Not Found

If a GitHub username does not exist:

```txt
GitHub user not found.
```

---

## No Repositories

If the user has no public repositories, the app shows a friendly message instead of breaking.

---

# Example Usernames

Try:

```txt
torvalds
```

```txt
vercel
```

```txt
gaearon
```

```txt
mKaif1193
```

---

# Future Improvements

With more time, I would add:

- Charts and graphs
- Compare two GitHub users
- Dark/light theme toggle
- Pagination
- API caching
- Better mobile animations