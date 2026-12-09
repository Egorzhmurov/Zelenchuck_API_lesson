# Todo List App Client

A lightweight React frontend client built to interact with the Go REST API service ([`todo-list-service`](https://github.com/StarLance-Squad/todo-list-service)). Implements user registration, JWT authentication, and protected task management using native `fetch` and React hooks.

---

## Tech Stack

- **Frontend:** React (Create React App), JavaScript (ES6+), HTML5
- **State & Lifecycle:** React Hooks (`useState`, `useEffect`)
- **HTTP Client:** Native Browser `fetch` API
- **Backend Service:** Go REST API (`todo-list-service`)

---

## Implemented Features

- **User Registration (`RegisterUser`)**
  - Controlled form inputs for `username`, `email`, `password`, and password confirmation.
  - Client-side validation for non-empty and matching passwords.
  - Handles `201 Created` (registration success) and `409 Conflict` (existing user/email).
- **User Login (`Login`)**
  - Authenticates credentials via `POST` request and stores the returned JWT token in root application state (`App.js`).
  - Handles `200 OK` and `401 Unauthorized` responses.
- **View Todo List (`TodoList`)**
  - Automatically fetches the authenticated user's tasks via `useEffect` whenever the JWT token changes.
  - Sends `Authorization: Bearer <token>` header and renders items dynamically.
- **Create Todo Item (`CreateNewTodoItem`)**
  - Protected form visible only after authentication.
  - Submits `{ title, description, completed: false }` with `Authorization: Bearer <token>` and clears inputs upon `201 Created`.

---

## Project Structure

```text
todo-list-app-client/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── CreateNewTodoItem/
│   │   │   └── index.js
│   │   ├── Login/
│   │   │   └── index.js
│   │   ├── RegisterUser/
│   │   │   └── index.js
│   │   └── TodoList/
│   │       └── index.js
│   ├── utils/
│   │   └── postHandler/
│   │       └── index.js
│   ├── App.js
│   ├── index.css
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

---

## API Endpoints Used

| Feature | Method | Endpoint | Auth Required | Expected Status |
| :--- | :--- | :--- | :--- | :--- |
| Register User | `POST` | `/authentication/register` | No | `201 Created` / `409 Conflict` |
| Login User | `POST` | `/authentication/login` | No | `200 OK` / `401 Unauthorized` |
| Get All Todos | `GET` | `/todos` | Yes (`Bearer` JWT) | `200 OK` |
| Create Todo | `POST` | `/todos` | Yes (`Bearer` JWT) | `201 Created` |

---

## Getting Started (Windows PowerShell)

### 1. Prerequisites
- **Node.js** (LTS version recommended) and **npm**
- Running instance of the Go backend ([`todo-list-service`](https://github.com/StarLance-Squad/todo-list-service)) on `http://localhost:8000`

### 2. Installation
```powershell
git clone [https://github.com/StarLance-Squad/todo-list-app-client.git](https://github.com/StarLance-Squad/todo-list-app-client.git)
cd todo-list-app-client
npm install
```

### 3. Configure API Base URL
By default, the components target `http://localhost:8000`. If your Go API runs on a different host or port, update `API_URL` / `MAIN_URL` in:
- `src/pages/RegisterUser/index.js`
- `src/pages/Login/index.js`
- `src/pages/CreateNewTodoItem/index.js`
- `src/pages/TodoList/index.js`

### 4. Run in Development Mode
```powershell
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```powershell
npm run build
```

---

## Backend & CORS Configuration

When running the frontend on `http://localhost:3000` and the Go backend on `http://localhost:8000`, ensure the backend `.env` and CORS middleware allow requests from the React origin and permit the `Authorization` header:

```env
ALLOWED_ORIGINS=http://localhost:3000
```

---

## Known Limitations & Future Improvements

- **Session Persistence:** The JWT token is currently stored in React component state (`App.js`) and resets on page reload; persisting it in `localStorage` will keep users logged in across refreshes.
- **Auto-Refresh on Create:** Adding a new task in `CreateNewTodoItem` does not automatically trigger a refetch in `TodoList` until re-login; lifting the todo list state or a refresh trigger up to `App.js` resolves this.
- **Routing:** All components render on a single view (`App.js`); adding `react-router-dom` can separate `/register`, `/login`, and `/todos` into dedicated routes.
