# Lux Cafe Online Delivery Management System

An online food ordering and delivery management system.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript

### Backend
- Java
- Spring Boot
- Maven
- Spring Data JPA

### Database
- MySQL

## Developers

- Frontend Developer: Daniel A
- Backend Developer: Shajahan

## Project Structure

- frontend/ - React customer menu application
- backend/ - Spring Boot REST API

## Frontend Features

1. Header and page layout
2. Menu item cards
3. Category tabs
4. Search and filters
5. Sorting
6. Customization modal
7. Dynamic pricing
8. API integration

## Backend Features

1. Food Categories API
2. Food Menu API
3. Food Search API
4. Food Filtering API
5. Food Customization API
6. Dynamic Price Calculation
7. Validation
8. Exception Handling
9. MySQL Database Integration

## Prerequisites

Install the following before running the project:

- Node.js and npm
- Java JDK
- Apache Maven
- MySQL Server

## Frontend Setup

Open the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

## Backend Setup

### Step 1: Open the backend folder

```bash
cd backend
```

### Step 2: Configure MySQL Database

Make sure MySQL Server is running.

Update your database configuration in:

```text
src/main/resources/application.properties
```

Configure your MySQL database name, username, password and connection URL.

### Step 3: Build the Backend

Run:

```bash
mvn clean install
```

### Step 4: Start Spring Boot Application

Run:

```bash
mvn spring-boot:run
```

The backend API will run at:

```text
http://localhost:8080
```

### Step 5: Test Backend

You can test the backend APIs using Postman or PowerShell.

Example:

```text
http://localhost:8080/api/food-items/available
```

## Running the Complete Project

Run the frontend and backend in separate terminals.

**Terminal 1 – Backend**

```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 – Frontend**

```bash
cd frontend
npm run dev
```

Make sure MySQL Server is running before starting the backend.
