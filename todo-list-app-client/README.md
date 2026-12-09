# Todo List App Client (React)

React frontend client for the Go REST API service (`todo-list-service`).

## Implemented Features
- Register User: `POST /authentication/register`
- Login User: `POST /authentication/login`
- Get All Todos: `GET /todos`
- Create Todo Item: `POST /todos`

## Setup & Run (Windows PowerShell)

1. Install dependencies:
   ```powershell
   npm install
   ```
2. Ensure the Go API is running on `http://localhost:8000` with `ALLOWED_ORIGINS=http://localhost:3000`.
3. Start the React development server:
   ```powershell
   npm start
   ```
4. Build for production:
   ```powershell
   npm run build
   ```
