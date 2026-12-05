# Week 4 — Full Stack Student Management System

Complete Full Stack Student Management System built with **React.js**, **Node.js**, **Express.js**, and **MySQL** for the Codomax Digital Solutions Internship (Module 04).

## Architecture
- `client/`: React.js + Vite frontend with form validation, live search, department filtering, CRUD actions, and detail modal
- `server/`: Node.js + Express.js REST API connected to MySQL via `mysql2/promise`, plus static serving of `client/dist` in production

## Setup & Run Locally
1. Initialize the MySQL database:
   ```bash
   mysql -u root -p < server/schema.sql
   ```
2. Configure environment variables:
   ```bash
   cp server/.env.example server/.env
   ```
3. Install dependencies for both `server` and `client`:
   ```bash
   npm run install:all
   ```
4. Run in development (in two terminals):
   ```bash
   npm --prefix server run dev
   npm --prefix client run dev
   ```
5. Or build frontend and serve full-stack from Express:
   ```bash
   npm run build
   npm start
   ```

## Run Tests
```bash
npm test
```
