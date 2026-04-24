# Video Game Sales Frontend

A React-based frontend for the Video Game Sales API. The application lets users log in with GitHub OAuth, browse games, filter data, add games to their library, and view interactive analytics charts for game and sales data.

## Contents

- GitHub OAuth login through the backend API
- Protected routes for authenticated users
- Dashboard with paginated game cards
- Filtering by name, genre, platform, and publisher
- User library with status and rating
- Analytics view with charts and top lists
- Responsive layout
- Docker/Nginx for production

## Technologies

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Recharts
- Lucide React
- Docker
- Nginx

## Project Structure

```text
.
├── public/                       # Static public assets
├── src/
│   ├── components/               # UI components
│   │   ├── analysis/             # Charts, filters, and analytics components
│   │   ├── games/                # Game cards, library cards, and filters
│   │   └── ui/                   # Reusable UI components
│   ├── hooks/                    # React hooks for auth, games, library, and analytics
│   ├── layout/                   # Main layout
│   ├── pages/                    # Pages/routes
│   ├── routes/                   # GuestRoute and ProtectedRoute
│   ├── services/                 # API requests
│   ├── types/                    # TypeScript types
│   ├── utils/                    # Utility functions
│   ├── app.tsx                   # Application routing
│   └── main.tsx                  # Entry point
├── docker-compose.yml
├── Dockerfile
├── nginx.conf
├── package.json
└── README.md
```

## Requirements

- Node.js 20 or later
- npm
- A running instance of the Video Game Sales API backend
- Docker and Docker Compose if the application should be run in containers

## Environment Variables

Create a `.env` file in the project root.

```env
VITE_API_URL=http://localhost:8080/api/v2
```

For production, the value should point to the public API address, for example:

```env
VITE_API_URL=https://example.com/api/v2
```

## Installation

```bash
npm install
```

## Run the Development Server

```bash
npm run dev
```

Vite will then show the local address in the terminal, usually:

```text
http://localhost:5173
```

If the backend CORS allowlist only allows the frontend on port `3005`, update the backend CORS configuration or run the frontend through Docker/Nginx on port `3005`.

## Run with Docker

Build and start the frontend:

```bash
docker compose up -d --build
```

The application will then run at:

```text
http://localhost:3005
```

The Docker build compiles the React application and serves it through Nginx.

## NPM Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts Vite in development mode               |
| `npm run build`   | Type-checks and builds the production version |
| `npm run lint`    | Runs ESLint                                   |
| `npm run preview` | Previews the production build locally         |

## Routes

| Route            | Access        | Description                       |
| ---------------- | ------------- | --------------------------------- |
| `/`              | Guest         | Redirects to `/login`             |
| `/login`         | Guest         | Login page                        |
| `/auth/callback` | Guest         | OAuth callback after GitHub login |
| `/dashboard`     | Authenticated | Game list and filtering           |
| `/mylibrary`     | Authenticated | User's game library               |
| `/analysis`      | Authenticated | Charts and analytics data         |
| `/profile`       | Authenticated | Profile and account management    |
| `*`              | Everyone      | 404 page                          |

## API Integration

The frontend uses `VITE_API_URL` as its base URL and communicates with the backend endpoints, including:

| Feature        | Endpoint                               |
| -------------- | -------------------------------------- |
| GitHub login   | `/auth/github`                         |
| Current user   | `/auth/me`                             |
| Logout         | `/auth/logout`                         |
| Delete account | `/auth/me`                             |
| Games          | `/games`                               |
| Filter values  | `/genres`, `/platforms`, `/publishers` |
| Library        | `/library`                             |
| Analytics      | `/analysis/*`                          |

Authenticated requests are sent with:

```ts
credentials: "include";
```

This means the backend auth cookie is used for the session.

## Main Features

### Login and Session Handling

`src/services/OAuth.ts` handles GitHub login, the current user, logout, and auth state. `GuestRoute` and `ProtectedRoute` control which pages are accessible depending on whether the user is logged in.

### Dashboard

The dashboard fetches games through `src/services/gameService.ts`. It supports pagination and filters for name, genre, platform, and publisher.

### My Library

The library uses `src/services/libraryService.ts` to fetch, update, and remove the user's library entries. Games can be added from game cards in the dashboard.

### Analytics

The analytics view uses `src/services/analysisService.ts` and Recharts to display sales by year, genre breakdowns, and top lists.

## Build for Production

```bash
npm run build
```

Production files are created in:

```text
dist/
```

Preview the build:

```bash
npm run preview
```

## Production Server with Nginx

The `Dockerfile` first builds the application with Node and then copies `dist/` to an Nginx container. `nginx.conf` is configured for SPA routing with:

```nginx
try_files $uri $uri/ /index.html;
```

This makes direct visits to routes such as `/dashboard` and `/analysis` work correctly.

## Troubleshooting

### API Requests Fail

Check that `VITE_API_URL` points to the backend `/api/v2` base path.

### Login Does Not Work

Check that the backend GitHub OAuth variables are set correctly and that the callback URL matches the one registered with GitHub.

### 401 After a While

The session or JWT token may have expired. The application tries to handle this by logging the user out and requiring a new login.

### Direct Link to a Protected Page Returns 404 in Production

Check that the Nginx configuration uses fallback to `index.html`.

## License

Private project according to `package.json`.
