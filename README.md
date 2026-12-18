# GradClear

## Project information

- **Name:** Mbonyumugara Mushi
- **Student ID:** 27906
- **Project:** GradClear (university graduation clearance management)
- **Course:** INSY 8322, Web Technology and Internet
- **Institution:** Adventist University of Central Africa (AUCA)

## Repositories

- **Backend (Spring Boot):** https://github.com/Mugara250/grad-clear-backend
- **Frontend (React):** https://github.com/Mugara250/grad-clear-frontend

## What the project does

GradClear manages graduation clearance. Students send clearance requests to officers, officers move each request through PENDING, UNDER_REVIEW, APPROVED or REJECTED, and APPROVED requests can receive clearance documents.

The React application has pages for students, officers, departments, clearance types and clearance requests, plus the history of clearance documents of each student.

## Technologies

- **Backend:** Java 21, Spring Boot, Spring Data JPA, PostgreSQL 17, Docker Compose, Maven
- **Frontend:** React (Vite), React Router, Axios, Tailwind CSS

## Requirements

- JDK 21
- Docker and Docker Compose
- Node.js 18 or newer, and npm
- Git

## How to run the two applications

Start the backend first, because the frontend calls it.

### 1. Backend (grad-clear-backend)

```bash
git clone https://github.com/Mugara250/grad-clear-backend.git
cd grad-clear-backend

# start PostgreSQL (container grad_clear_db, port 5438, database gradclear_db)
docker compose up -d

# start the Spring Boot application
./mvnw spring-boot:run          # on Windows: mvnw.cmd spring-boot:run
```

- The API runs on http://localhost:8088
- Check it in a browser: http://localhost:8088/api/clearance-types/all
- The tables are created automatically at startup (`spring.jpa.hibernate.ddl-auto=update`).
- Database settings are in `src/main/resources/application.properties` (user `postgres`, password `postgres`, port `5438`).

### 2. Frontend (React)

```bash
git clone https://github.com/Mugara250/grad-clear-frontend.git
cd grad-clear-frontend

npm install
npm run dev
```

- The application runs on http://localhost:5173
- It calls the backend at `http://localhost:8088/api` (set in `src/api/api.js`).
- The backend must allow the origin `http://localhost:5173` (CORS) for the requests to work.

### 3. Use the application

1. Open http://localhost:5173
2. Create clearance types and departments, then officers and students.
3. Create a clearance request from **Clearance requests > + New clearance request**.
4. Move a request to UNDER_REVIEW and then APPROVED from the list, then open it to save a clearance document.

## Stopping everything

- Stop the frontend and the backend with `Ctrl + C` in their terminals.
- Stop the database with `docker compose down` in the backend folder (add `-v` to also delete the data).
```
