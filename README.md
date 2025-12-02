# Elira Haven - Luxury Hotel Booking System

A complete, production-ready hotel booking website built with Node.js, Express, MySQL, and Vanilla HTML/CSS/JS.

## Features

- **User Interface**: Responsive, luxury-themed design.
- **Room Management**: View rooms, filter, and view details.
- **Booking System**: Real-time booking with date validation and price calculation.
- **Authentication**: User registration, login, and profile management (JWT-based).
- **Admin Dashboard**: Manage rooms (CRUD) and bookings (Status updates).
- **Database**: MySQL relational database.

## Prerequisites

- Node.js (v14+)
- MySQL Server

## Setup Instructions

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Database Setup**
    - Ensure your MySQL server is running.
    - Create a `.env` file in the root directory (copy from `.env.example`) and update the database credentials:
    ```
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=your_password
    DB_NAME=elira_haven
    JWT_SECRET=your_secret_key
    ```

4.  **Initialize Database**
    - Run the initialization script to create tables and seed data:
    ```bash
    node utils/init-db.js
    ```

5.  **Run the Application**
    - Development mode (with nodemon):
    ```bash
    npm run dev
    ```
    - Production mode:
    ```bash
    npm start
    ```

6.  **Access the Website**
    - Open your browser and go to `http://localhost:3000`

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (Protected)

### Rooms
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:id` - Get single room
- `POST /api/rooms` - Create room (Admin)
- `PUT /api/rooms/:id` - Update room (Admin)
- `DELETE /api/rooms/:id` - Delete room (Admin)

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings/my` - Get user bookings (Protected)
- `GET /api/bookings` - Get all bookings (Admin)
- `PUT /api/bookings/:id/status` - Update booking status (Admin)

## Project Structure

- `config/` - Database configuration
- `controllers/` - Route logic
- `database/` - SQL schema and seed files
- `middleware/` - Auth and error handling middleware
- `models/` - Database queries (implicit in controllers for this simple setup)
- `public/` - Static frontend files (HTML, CSS, JS)
- `routes/` - API route definitions
- `utils/` - Helper functions
