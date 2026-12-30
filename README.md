# Task Management

[![CI](https://github.com/NizamChy/task-management-client/actions/workflows/ci.yml/badge.svg)](https://github.com/NizamChy/task-management-client/actions/workflows/ci.yml)

A personal task board that looks like a notebook. Write a task down, then move it from to-do to ongoing to completed.

**[Live site](https://task-in.web.app)** · **[Server repository](https://github.com/NizamChy/task-management-server)**

## Features

- Add, edit and delete tasks with a deadline and a priority.
- Drag tasks between the three columns, or use the status menu on each card.
- Tasks past their deadline are marked as overdue.
- Tasks are saved to your account and visible only to you.
- Sign up and sign in with email or Google, and reset a forgotten password.
- Light and dark colours, on phones and large screens.

## Tech stack

| Area      | Tools                                           |
| --------- | ----------------------------------------------- |
| UI        | React 18, TypeScript, Tailwind CSS, Radix UI    |
| Drag/drop | dnd kit                                         |
| Routing   | React Router 7, with each page loaded on demand |
| Data      | TanStack Query                                  |
| Forms     | React Hook Form, Zod                            |
| Auth      | Firebase Authentication                         |
| Quality   | Vitest, ESLint, Prettier                        |
| Hosting   | Firebase Hosting                                |

## Getting started

You need Node.js 22.

```bash
git clone https://github.com/NizamChy/task-management-client.git
cd task-management-client
npm install
npm run dev
```

Open `http://localhost:5173`. No configuration is needed, because the site uses the live API by default.

To use a [local server](https://github.com/NizamChy/task-management-server) instead, create `.env.local`:

```bash
VITE_API_URL=http://localhost:5000
```

To sign in without real accounts, run `firebase emulators:start --only auth` and add `VITE_AUTH_EMULATOR=http://127.0.0.1:9099`.

## Scripts

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start the development server         |
| `npm run build`        | Check types and build for production |
| `npm test`             | Run the tests                        |
| `npm run lint`         | Check code with ESLint               |
| `npm run format:check` | Check formatting with Prettier       |

## Deployment

```bash
npm run build
firebase deploy --only hosting
```
