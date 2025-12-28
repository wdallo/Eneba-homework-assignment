# EnebaProj

This project is a full-stack application with a Node.js/Express backend and a React frontend, designed to manage and display game data.

## Backend

- **Node.js/Express** server for API endpoints
- **Sequelize** for database ORM (see `config/database.js`)
- Game data model and controller
- Rate limiting middleware
- Graceful shutdown utility

### Running the Backend

1. Navigate to the `backend` folder:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the server:
   ```sh
   node app.js
   ```

## Frontend

- **React** app bootstrapped with Vite
- Components for displaying games
- API utility for backend communication

### Running the Frontend

1. Navigate to the `frontend` folder:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```

## Environment Variables (.env)

The backend uses environment variables for configuration. Create a `.env` file in the `backend/` directory based on the provided `.env.example`:

```
BACKEND_PORT=3000
# For local SQLite
SQLITE_FILE=./config/gamesdb.sqlite
# For Postgres (remote)
POSTGRES_URL=postgres://username:password@host:port/database
# Choose which to use: "sqlite" (local) or "postgres" (remote/production)
DB_TYPE=sqlite
```

**Instructions:**

1. Copy `.env.example` to `.env` in the `backend/` folder.
2. Adjust values as needed for your environment (e.g., database type, connection string).
3. The backend will load these variables automatically on startup.
