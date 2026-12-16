# Aurevia MySQL Login Backend

This adds real MySQL-backed registration and login to the existing React/Vite Aurevia project.

## 1. Create the database

Open MySQL Workbench or the MySQL command line and run `schema.sql`.

## 2. Configure the backend

Open a terminal in this `backend` folder:

```bash
npm install
```

Copy `.env.example` to `.env`, then enter your MySQL password in `DB_PASSWORD`. Set a long random value for `JWT_SECRET`.

## 3. Start the backend

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health` and confirm it reports `database: connected`.

## 4. Start the frontend

In another terminal, go to the project root (`Aurevia`) and run:

```bash
npm install
npm run dev
```

Open the Vite URL, then use **Create Account** to register. The user will be stored in MySQL. Sign in using the same email and password.

## Demo login

The existing demo account is no longer hard-coded. Create it once through the Create Account form with:
- Name: Aarav Gill
- Email: traveler@aurevia.in
- Password: Punjab@2026

Then the **Continue as Demo Traveler** shortcut can sign in with that account.

## Database table

`users` stores `id`, `full_name`, `email`, `password_hash`, and timestamps. Passwords are hashed with bcrypt; plain-text passwords are never stored.

For deployment, use HTTPS, a strong secret, rate limiting, and secure token/session handling. The forgot-password screen remains a demo preview and does not send reset emails.
