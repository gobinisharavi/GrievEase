# Smart Complaint Management System

A full-stack web application for raising and tracking complaints (e.g., in an apartment/college setting). Users can raise complaints and track their status; admins can view, prioritize, and resolve them.

## Tech Stack

- **Frontend:** React, React Router, Axios, HTML5, CSS3
- **Backend:** Spring Boot, Spring Web, Spring Data JPA
- **Database:** MySQL
- **ORM:** Hibernate (via Spring Data JPA)

## Features

- User registration and login (role-based: USER / ADMIN)
- Users can raise complaints with category, description, and priority
- Users can track the status of their own complaints (Pending / In Progress / Resolved)
- Admins can view all complaints, filter by status, update status, and delete complaints
- Admin dashboard with live stats (total, pending, in progress, resolved)

## Project Structure

```
complaint-management-system/
├── backend/                # Spring Boot application
│   ├── src/main/java/com/complaint/management/
│   │   ├── model/          # Entities: User, Complaint, Role, Status, Priority
│   │   ├── repository/     # Spring Data JPA repositories
│   │   ├── service/        # Business logic
│   │   └── controller/     # REST API endpoints
│   ├── src/main/resources/application.properties
│   └── pom.xml
├── frontend/                # React application
│   ├── src/components/     # Login, Register, ComplaintForm, ComplaintList, AdminDashboard
│   ├── src/services/api.js # Axios API calls
│   └── package.json
├── database/schema.sql      # MySQL schema (reference)
└── README.md
```

## Setup Instructions

### 1. Database
Create a MySQL database (or let Spring Boot auto-create it):
```sql
CREATE DATABASE complaint_management;
```

### 2. Backend (Spring Boot)
Update `backend/src/main/resources/application.properties` with your MySQL username/password.

```bash
cd backend
mvn spring-boot:run
```
Backend runs at `http://localhost:8080`

### 3. Frontend (React)
```bash
cd frontend
npm install
npm start
```
Frontend runs at `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login |
| POST | /api/complaints | Raise a new complaint |
| GET | /api/complaints | Get all complaints (admin) |
| GET | /api/complaints/user/{userId} | Get complaints for a user |
| GET | /api/complaints/status/{status} | Get complaints by status |
| PUT | /api/complaints/{id}/status | Update complaint status |
| DELETE | /api/complaints/{id} | Delete a complaint |
| GET | /api/complaints/dashboard | Get dashboard stats |

## Future Improvements

- JWT-based authentication (currently basic email/password check)
- Password hashing (BCrypt) instead of plain text storage
- Email notifications on status change
- Pagination for complaint lists

## Author

Gobinisha
