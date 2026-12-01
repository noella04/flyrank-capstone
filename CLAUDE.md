# Project Context

## Stack
- React + Vite (exact versions are in package.json)
- JavaScript (ES6+)
- Plain CSS
- Node.js LTS, npm
- Tests: Vitest + React Testing Library

## Conventions
- Functional components and hooks only
- One component per file, PascalCase filenames (e.g. ChatBox.jsx)
- Small, readable functions with comments for non-obvious logic
- Commits follow Conventional Commits (feat:, fix:, docs:, chore:)

## Rules for the AI assistant
- Keep file structure minimal and simple
- Explain changes step by step
- Never commit secrets or API keys; use .env
- Ask before adding new dependencies

## Rules learned from FE-03
- Any form with type="email" or required fields sets noValidate and renders its own error messages; the browser's built-in popups must not replace them
- Validation lives in pure functions in src/utils/validators.js with unit tests, never inline in JSX
- Before approving an AI plan, check that every item in the prompt appears in it (files, rules, aria attributes, tests); add anything missing to the plan first
- After the AI says it is done, run npm test yourself and use git grep to confirm each required attribute (htmlFor, aria-describedby) exists; a green test run is not proof the spec was met
- Change only the files named in the prompt; report any other file touched (e.g. index.html, index.css)
- Before running npm run dev, check that no dev server is already running on port 5173