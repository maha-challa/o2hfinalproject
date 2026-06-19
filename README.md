# o2h Mini Project Management Portal

A full-stack project task management web application built for the **o2h Full Stack Application Developer Fresher Hiring Assessment**. 

This application implements the **Advanced Version** of the hiring specifications, incorporating secure JWT authentication, real-time dashboard statistics, task filters, responsive search, pagination, light/dark mode styling, SQLite/MySQL database configuration, and a complete Jest/Supertest suite.

---

## 🌟 Features Implemented

### Frontend (React.js)
1. **User Authentication Pages**: Modern registration and login screens.
2. **Dashboard Page**:
   - **Interactive Statistics Cards**: Displays counts for Total, Pending, In Progress, and Completed tasks.
   - **Search Capability**: Snappy search across titles and descriptions.
   - **Filter Tabs**: Tabs to instantly filter tasks by status (*All, Pending, In Progress, Completed*).
   - **Sort Dropdown**: Sort tasks by Created Date (Newest/Oldest) or Title (A-Z, Z-A).
   - **Pagination**: Client-side navigated pagination communicating with backend pages.
   - **Responsive Design**: Mobile-friendly layout.
   - **Actions**: Mark task as completed (one-click tick) or change to intermediate status, and delete task (with confirm modal).
3. **Add Task Page**: Form validation (Title required, Description length validation with live character count).
4. **Theme Toggle**: Easy dark/light mode toggle with state persisted in local storage.

### Backend (Node.js + Express)
1. **JWT Authentication**: Guards task endpoints; issues token valid for 30 days upon registration/login.
2. **RESTful Task APIs**: Validated endpoints with pagination, sorting, search matching, and status querying.
3. **Robust Database Design**: Sequelize mapping for relational schema with support for SQLite (development) and MySQL (production).
4. **Unit Test Suite**: 13 mock integration tests covering authorization protection, authentication flows, inputs validation, and CRUD operations.

---

## 📁 Folder Structure

The project matches the expected hiring assessment folder structure:

```
project-root/
├─ backend/
│  ├─ config/        # Database configurations (database.js)
│  ├─ controllers/   # Controllers for Auth and Tasks
│  ├─ models/        # Sequelize models (User, Task)
│  ├─ routes/        # Router files (authRoutes, taskRoutes)
│  ├─ middleware/    # Auth token verification middleware
│  ├─ tests/         # Unit test suites (task.test.js)
│  ├─ .env           # Environment configurations (local secrets)
│  └─ server.js      # Express server entry point
├─ frontend/
│  ├─ src/
│  │  ├─ components/ # Reusable UI (Navbar, StatsDashboard, TaskCard)
│  │  ├─ context/    # Global Theme Context
│  │  ├─ pages/      # Pages (Login, Register, Dashboard, AddTask)
│  │  ├─ services/   # Axios Client configuration and API callers
│  │  ├─ index.css   # Core design system and theme styling
│  │  ├─ main.jsx    # Vite application entry script
│  │  └─ App.jsx     # Route selector logic
│  ├─ vite.config.js # Proxy and dev-server configuration
│  └─ index.html     # HTML template and Google Fonts load
└─ README.md         # Technical documentation
```

---

## 🛠️ Tech Stack
- **Frontend**: React (Vite), Axios, Custom Vanilla CSS (Design system, responsive design, animations, dark mode)
- **Backend**: Node.js, Express, Sequelize ORM
- **Database**: SQLite (Default out-of-the-box local setup) / MySQL (Configuration switchable)
- **Testing**: Jest, Supertest

---

## 🚀 Setup & Installation Steps

### Prerequisites
Make sure you have **Node.js** (v18+) and **npm** installed on your system.

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd maha
```

### Step 2: Set up Backend
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` folder (a default `.env` is already created for you with SQLite dialect: `DB_DIALECT=sqlite`). If you want to use MySQL, uncomment and fill out the following properties:
   ```env
   PORT=5000
   JWT_SECRET=o2h_secret_key_123_super_secure_token
   DB_DIALECT=sqlite

   # For MySQL, change DB_DIALECT and uncomment the below:
   # DB_DIALECT=mysql
   # DB_HOST=localhost
   # DB_PORT=3306
   # DB_NAME=o2h_task_db
   # DB_USER=root
   # DB_PASSWORD=yourpassword
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will boot on `http://localhost:5000` and automatically create/sync the database file `database.sqlite` (or your MySQL database schema).*

### Step 3: Set up Frontend
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the frontend Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend will start on `http://localhost:3000`.*
4. Open your browser and navigate to `http://localhost:3000` to interact with the application.

---

## 📝 Assumptions Made
1. **SQLite as the Default DB**: SQLite is preferred by default for evaluation as it requires zero setup or external installation (like running MySQL server). To evaluate MySQL, the reviewer just needs to create a blank MySQL schema named `o2h_task_db`, configure the `.env` credentials, and restart the backend.
2. **User Isolation**: All tasks are associated with a logged-in user via `userId`. Users can only view, create, edit, or delete tasks belonging to their own account.
3. **Status Cycle**: The dashboard task cards show a quick selector dropdown to move tasks through Pending, In Progress, and Completed, and a quick "Complete" checkmark button.
4. **Vite Proxying**: The React application is configured to proxy all `/api/*` endpoints to `http://localhost:5000` inside `vite.config.js` to simplify CORS handling.

---

## 🧪 Running Unit Tests

The backend includes a comprehensive unit testing suite:
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Run the test command:
   ```bash
   npm run test
   ```
   *Tests run against a temporary in-memory SQLite database instance (`NODE_ENV=test`) to isolate test runs.*

---

## 📘 API Documentation

All API endpoints are prefixed with `/api` and expect JSON payloads where applicable. Protected endpoints require the header `Authorization: Bearer <JWT_TOKEN>`.

### 🔐 Authentication Endpoints

#### 1. Register User
- **Endpoint**: `POST /api/auth/register`
- **Request Payload**:
  ```json
  {
    "username": "candidate_developer",
    "password": "Password123"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "id": 1,
    "username": "candidate_developer",
    "token": "eyJhbGciOiJIUzI1NiIsInR5..."
  }
  ```

#### 2. Login User
- **Endpoint**: `POST /api/auth/login`
- **Request Payload**:
  ```json
  {
    "username": "candidate_developer",
    "password": "Password123"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "id": 1,
    "username": "candidate_developer",
    "token": "eyJhbGciOiJIUzI1NiIsInR5..."
  }
  ```

---

### 📋 Task Endpoints (Protected)

#### 1. Create a Task
- **Endpoint**: `POST /api/tasks`
- **Request Payload**:
  ```json
  {
    "title": "Build Project Dashboard",
    "description": "Develop a responsive React dashboard layout for managing tasks.",
    "status": "In Progress"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "id": 1,
    "title": "Build Project Dashboard",
    "description": "Develop a responsive React dashboard layout for managing tasks.",
    "status": "In Progress",
    "userId": 1,
    "updated_at": "2026-06-20T00:00:00.000Z",
    "created_at": "2026-06-20T00:00:00.000Z"
  }
  ```

#### 2. Get All Tasks (Supports Filtering, Search, Sort & Pagination)
- **Endpoint**: `GET /api/tasks`
- **Query Parameters (All Optional)**:
  - `status`: Filter by status (`Pending`, `In Progress`, `Completed`, `All`). Default: `All`.
  - `search`: Filter tasks with titles/descriptions containing search query.
  - `sortBy`: Field to sort by (`created_at`, `title`). Default: `created_at`.
  - `sortOrder`: Sorting direction (`ASC`, `DESC`). Default: `DESC`.
  - `page`: Page number for pagination. Default: `1`.
  - `limit`: Number of tasks per page. Default: `6`.
- **Response (200 OK)**:
  ```json
  {
    "tasks": [
      {
        "id": 1,
        "title": "Build Project Dashboard",
        "description": "Develop a responsive React dashboard layout for managing tasks.",
        "status": "In Progress",
        "userId": 1,
        "created_at": "2026-06-20T00:00:00.000Z",
        "updated_at": "2026-06-20T00:00:00.000Z"
      }
    ],
    "totalTasks": 1,
    "totalPages": 1,
    "currentPage": 1
  }
  ```

#### 3. Update Task Status or Details
- **Endpoint**: `PUT /api/tasks/:id`
- **Request Payload (Partial or full)**:
  ```json
  {
    "status": "Completed"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "id": 1,
    "title": "Build Project Dashboard",
    "description": "Develop a responsive React dashboard layout for managing tasks.",
    "status": "Completed",
    "userId": 1,
    "created_at": "2026-06-20T00:00:00.000Z",
    "updated_at": "2026-06-20T00:05:00.000Z"
  }
  ```

#### 4. Delete a Task
- **Endpoint**: `DELETE /api/tasks/:id`
- **Response (200 OK)**:
  ```json
  {
    "message": "Task deleted successfully",
    "id": "1"
  }
  ```

#### 5. Get Dashboard Statistics
- **Endpoint**: `GET /api/tasks/stats`
- **Response (200 OK)**:
  ```json
  {
    "total": 3,
    "pending": 1,
    "inProgress": 1,
    "completed": 1
  }
  ```
