# ThoughtLine Frontend

React single-page frontend for the ThoughtLine publishing platform (publications, news, polls, discussions, user and admin areas).

> **Project status: not actively maintained.** This repository is published as-is and is not under active development. Issues and pull requests may not be reviewed.
>
> **Security warning:** the project depends on outdated packages (for example `react` 16, `react-scripts` 3.4, `node-sass` 4, `axios` 0.21) that may contain known vulnerabilities. Update and audit the dependencies (`npm audit`) before using it anywhere beyond local experiments, and do not deploy it to production as is.

This repository contains only the frontend. The backend API it talks to is not included, so without a compatible backend you cannot sign in or see any data. The API host is set with `REACT_APP_API`; authentication uses Auth0 and is configured through the other variables in `.env.example`.

## Requirements

- Node.js 12 or 14 (`node-sass` 4 does not build on newer versions)

## Setup

```bash
npm install
cp .env.example .env.local   # fill in your backend and Auth0 values
npm start
```

The app runs at http://localhost:3000.

## Tech stack

- React 16 (class and function components), bootstrapped with Create React App (`react-scripts` 3.4)
- Redux with `redux-thunk`, React Router 5
- Material-UI 4, SCSS (`node-sass`), `draft-js` and custom `contentEditable` editors
- Auth0 (`auth0-js`, `@auth0/auth0-spa-js`) for authentication
- `axios` for REST calls, WebSockets for notifications and messages
- LiqPay checkout widget for donations and optional LogRocket session recording (both configured through env vars)
- Prettier, ESLint, `husky` and `lint-staged` for formatting

## Branches

| Branch | Description |
|---|---|
| `production` | Base branch |
| `qa` | Testing before release to production |

## License

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE). The license does not grant rights to the ThoughtLine name or logos.

Copyright 2026 LaSoft.
