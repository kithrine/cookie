# Cookie

Cookie is a full-stack to-do and notes app built with React, Redux Toolkit, Express, and MongoDB. The client provides separate task and notes views, while the server exposes a small REST API for creating, reading, updating, and deleting tasks and notes.

## Features

- Create, edit, complete, pin, archive, and delete tasks
- Filter tasks by status or priority: `Active`, `Completed`, `Urgent`, `High`, `Normal`, and `Low`
- Create, edit, pin, and delete notes
- Categorize notes as `General`, `Personal`, `Work`, or `Education`
- Toast notifications for create actions
- Theme-aware UI built with Tailwind CSS and daisyUI
- MongoDB persistence through Mongoose

## Tech Stack

**Client**

- React 19
- Vite / Rolldown Vite
- React Router
- Redux Toolkit
- Axios
- Tailwind CSS 4
- daisyUI
- react-hot-toast

**Server**

- Node.js
- Express 5
- Mongoose 8
- CORS
- dotenv

## Project Structure

```text
cookie/
  client/              React/Vite frontend
    public/            Static assets
    src/
      components/      Shared, task, and note UI components
      pages/           App routes
      redux/           Redux slices and API services
  server/              Express/MongoDB backend
    notes/             Note model, schema, routes, and handlers
    tasks/             Task model, schema, routes, and handlers
    index.js           API server entry point
  README.md
  SAVE-CODE.md         Scratch/reference snippets
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB connection string, either local MongoDB or MongoDB Atlas

### 1. Install dependencies

Install server dependencies:

```bash
cd server
npm install
```

Install client dependencies:

```bash
cd ../client
npm install
```

### 2. Configure environment variables

Create `server/.env`:

```env
EXPRESS_PORT=8000
MONGODB_URL=mongodb://127.0.0.1:27017/cookie
```

Create `client/.env`:

```env
VITE_PORT=5173
VITE_NODE_SERVER_URL=http://localhost:8000
```

If you use MongoDB Atlas, replace `MONGODB_URL` with your Atlas connection string.

### 3. Run the app

Start the API server from `server/`:

```bash
npm run dev
```

Start the frontend from `client/` in a second terminal:

```bash
npm run dev
```

Open the Vite URL shown in the terminal. With the example environment values above, the client runs at:

```text
http://localhost:5173
```

## Available Scripts

### Server

```bash
npm run dev
```

Runs the Express server with Node's watch mode.

```bash
npm test
```

Currently exits with the default placeholder test message.

### Client

```bash
npm run dev
```

Starts the Vite development server.

```bash
npm run build
```

Builds the client for production.

```bash
npm run preview
```

Previews the production build locally.

```bash
npm run lint
```

Runs ESLint against the client source.

## API Routes

The server mounts task routes at `/tasks` and note routes at `/notes`.

### Tasks

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/tasks/:field/:value` | Get tasks matching a field/value pair |
| `POST` | `/tasks` | Create a task |
| `PUT` | `/tasks/:id` | Update a task |
| `DELETE` | `/tasks/:id` | Delete a task |

Task documents use this shape:

```js
{
  title: String,
  text: String,
  priority: String,
  status: String,
  date: Date,
  pinned: Boolean
}
```

### Notes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/notes/:field/:value` | Get notes matching a field/value pair |
| `POST` | `/notes` | Create a note |
| `PUT` | `/notes/:id` | Update a note |
| `DELETE` | `/notes/:id` | Delete a note |

Note documents use this shape:

```js
{
  title: String,
  text: String,
  category: String,
  status: String,
  date: Date,
  pinned: Boolean
}
```

## Client Routes

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/todo` | Task list |
| `/notes` | Notes list |

## Development Notes

- The client reads the API base URL from `VITE_NODE_SERVER_URL`.
- The server reads its port from `EXPRESS_PORT`.
- Environment files are ignored by git, so each local setup needs its own `.env` files.
- The root `README.md` documents the whole app. `client/README.md` is the original Vite template README.
