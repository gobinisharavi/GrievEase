-- Smart Complaint Management System - Database Schema
-- Note: Spring Boot (spring.jpa.hibernate.ddl-auto=update) will auto-create these
-- tables on first run. This file is provided for reference / manual setup.

CREATE DATABASE IF NOT EXISTS complaint_management;
USE complaint_management;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER'
);

CREATE TABLE IF NOT EXISTS complaints (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(100) NOT NULL,
    description VARCHAR(1000) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    priority VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
    created_date DATETIME NOT NULL,
    resolved_date DATETIME,
    user_id BIGINT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Sample data (optional)
-- INSERT INTO users (name, email, password, role) VALUES
-- ('Admin User', 'admin@example.com', 'admin123', 'ADMIN'),
-- ('Test User', 'user@example.com', 'user123', 'USER');
