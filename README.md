# Clinic and Library App

Spring Boot backend and React frontend. The frontend manages offices through the backend.

## Requirements
- Git
- Java JDK 21
- Maven
- PostgreSQL
- Node.js 22.22.0 or newer

## 1. Database
Start PostgreSQL and create the database (in pgAdmin or psql):

    CREATE DATABASE clinicsystem_db;

## 2. Backend (PowerShell, from the project folder)

    cd backend
    $env:DB_PASSWORD="your_postgres_password"
    mvn spring-boot:run

If your PostgreSQL username is not postgres, also set $env:DB_USERNAME.
The backend runs on http://localhost:8080

## 3. Frontend (second terminal, from the project folder)

    cd frontend
    npm ci
    npm run dev

Open http://localhost:5173 (offices page: http://localhost:5173/office).
Demo login: admin / 12345
