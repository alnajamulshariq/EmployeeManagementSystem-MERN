# Employee Management System

A simple MERN Stack Employee Management System where an admin can log in and manage employee records.

## Tech Stack

Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, dotenv, cors

Frontend: React.js, Vite, Tailwind CSS, React Router DOM, Axios, React Hook Form, Zod, react-hot-toast

## Project Structure

```text
backend/
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    seed/
    utils/
    server.js
  .env.example
  package.json

frontend/
  src/
    api/
    components/
    context/
    pages/
    routes/
    App.jsx
    main.jsx
  .env.example
  package.json
```

## Backend Setup

1. Open a terminal in the backend folder.

```bash
cd backend
npm install
```

2. Create a `.env` file from `.env.example`.

```bash
cp .env.example .env
```

On Windows PowerShell, `cp` also works. You can also run:

```powershell
Copy-Item .env.example .env
```

3. Fill in the backend environment variables.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employee-management-system
JWT_SECRET=replace_with_a_strong_secret
CLIENT_URL=http://localhost:5173
```

4. Seed the default admin.

```bash
npm run seed
```

Default admin:

```text
Email: admin@gmail.com
Password: admin123
```

5. Start the backend server.

```bash
npm run dev
```

The backend runs on `http://localhost:5000`.

## Frontend Setup

1. Open another terminal in the frontend folder.

```bash
cd frontend
npm install
```

2. Create a `.env` file from `.env.example`.

```bash
cp .env.example .env
```

On Windows PowerShell, you can also run:

```powershell
Copy-Item .env.example .env
```

3. Confirm the API URL.

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

4. Start the frontend.

```bash
npm run dev
```

The frontend runs on `http://localhost:5173`.

## API Routes

Auth:

```text
POST /api/auth/login
GET /api/auth/me
```

Employees:

```text
GET /api/employees
GET /api/employees/:id
POST /api/employees
PUT /api/employees/:id
DELETE /api/employees/:id
```

Employee list supports query filters:

```text
GET /api/employees?search=john&department=IT&status=active
```

## Notes

- All employee routes are protected with JWT authentication.
- The frontend stores the JWT in `localStorage` for this beginner-friendly project.
- For production, prefer secure HTTP-only cookies and stronger operational hardening.
