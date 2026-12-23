# User Security Dashboard
![Tests](https://github.com/harshala117/user-security-dashboard/actions/workflows/tests.yml/badge.svg)

A small full-stack app that shows which user accounts may be a security
risk because of old passwords, inactivity or missing MFA.

![Dashboard](screenshot.png)

## Features

- Go API at `GET /api/users`
- Day counts calculated from today's date on every request
- MFA filter
- Highlights for passwords older than 365 days and no access for 90+ days
- Risk level for each user, with the riskiest first
- "Data issue" badge for dates that should not be possible
- Unit tests for the Go API and the frontend logic
- Summary cards for total users, critical risk, disabled MFA and data issues

## Tech stack

Go (standard library only), React, Vite, Material UI, Vitest

## Setup

You need:

- Go (the version in `backend/go.mod` or newer)
- Node.js 22.12 or newer

Install the frontend packages:

```bash
cd frontend
npm install
```

## Run locally

Use two terminals, both starting from the project folder.

Terminal 1, backend (http://localhost:8080):

```bash
cd backend
go run .
```

Terminal 2, frontend:

```bash
cd frontend
npm run dev
```

Open http://localhost:5173

## Run the tests

From the project folder:

```bash
cd backend
go test ./...
```

```bash
cd frontend
npm test
```

## How it works

React calls `/api/users`. In development, Vite forwards that request to
the Go server, so no CORS setup is needed. Go calculates the day counts
and returns JSON. React handles filtering, sorting and highlighting.

## Design decisions and tradeoffs

- **Days are calculated in Go.** Every viewer gets the same numbers, even
  if their computer's clock is wrong. The tradeoff is that an open page
  must be refreshed to update the counts after midnight.
- **Data is stored in memory.** This keeps setup simple for 8 users. A
  real app would use a database.
- **Risk levels are my own addition.** Every sample user now has an old
  password and is inactive, so highlighting alone does not show who to
  fix first.

| Risk | Rule |
|---|---|
| Critical | No MFA and password older than 365 days |
| High | No MFA, or password older than 1,000 days |
| Medium | Password older than 365 days, or no access for 90+ days |
| Low | None of the above |

## Notes about the sample data

I kept the dates as given and flagged these problems:

- **Foo3 Bar3:** last access is before the account was created.
- **Human3:** password change is before the account was created.

Most sample day counts match May 18, 2025, but the "days since access"
values for Foo3 Bar3, Foo Bar4, Human1, Human2 and Human3 do not. The app
calculates its own values, so they differ from the sample table.

## What I would do next

- Store users in a database
- Add login and access control
- Add search and pagination for larger user lists