# How to Run RMS Locally

Follow these steps to start the Revenue Management System on your local machine.

## Prerequisites
- Docker & Docker Compose
- Java 17+ & Maven
- Node.js & npm

## 1. Start Support Services (Database)
The project uses PostgreSQL run via Docker.
```bash
docker-compose up -d db
```
- **DB URL**: `jdbc:postgresql://localhost:5432/rms_db`
- **User/Pass**: `rms_user` / `rms_password`

## 2. Start Backend (Spring Boot)
Open a terminal in the `backend` folder:
```bash
cd backend
mvn spring-boot:run
```
The server will start on `http://localhost:3214`.

## 3. Start Frontend (React)
Open a new terminal in the `frontend` folder:
```bash
cd frontend
npm run dev
```
The application will be available at `http://localhost:3000`.

## 4. Default Accounts
- The system handles authentication via JWT. You may need to inspect the `UserRepository` or `data.sql` (if it exists) to see initial users, or register a new one via API.
