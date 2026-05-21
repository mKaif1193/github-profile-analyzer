# Assessment Answers

## 1. How to run

npm install
npm run dev

Open http://localhost:3000

## 2. Stack choice

I used Next.js, TypeScript and Tailwind CSS because this task needs a clean web interface, API fetching, input handling and error states. TypeScript helps catch mistakes early. Tailwind helps build the UI quickly.

A worse choice would be plain HTML, CSS and JavaScript because the project would become harder to structure as features grow.

## 3. One real edge case

The app handles invalid GitHub usernames before calling the API.

File: src/app/page.tsx
Line: 24

Without this check, the app would send useless API requests and show confusing errors.

## 4. AI usage

I used ChatGPT to brainstorm project ideas.

## 5. Honest gap

One thing that is not good enough is that the app doesn't cache GitHub API responses. With another day, I would add caching so repeated searches are faster and don't hit the API rate limit.