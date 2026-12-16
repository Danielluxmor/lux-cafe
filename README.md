# ☕ Lux Cafe – Restaurant Management System

A full-stack restaurant dine-in ordering and management system built using **React.js, Spring Boot, Spring Security, JWT Authentication, and MySQL**.

Lux Cafe streamlines restaurant operations by connecting customers, administrators, kitchen staff, and waiters through an integrated ordering and management platform.

Customers can browse the menu, select restaurant tables, customize food items, place orders, and complete payments without requiring an account. Orders are processed by the kitchen, where staff update food preparation statuses. Once food is ready, waiters receive notifications and serve the prepared items to customers.

The platform provides secure, role-based access for restaurant administrators, kitchen staff, and waiters.

---

## 📌 Project Overview

**Project Name:** Lux Cafe Restaurant Management System

**Project Type:** Full-Stack Web Application

**Architecture:** Frontend–Backend REST API Architecture

**Primary Objective:** To simplify restaurant dine-in operations through centralized order processing, kitchen management, waiter coordination, and administrative control.

---

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS3
- Axios
- Lucide React
- Framer Motion

### Backend
- Java 17+
- Spring Boot
- Spring Data JPA
- Spring Security
- JWT Authentication
- Hibernate
- Maven
- RESTful APIs

### Database
- MySQL 8

### Development & Testing Tools
- Visual Studio Code
- IntelliJ IDEA / Eclipse
- Postman
- Git
- GitHub

---

## 👨‍💻 Development Team

| Developer | Responsibility |
|---|---|
| Daniel A | Frontend Development |
| Shajahan | Backend Development |

---

## 📂 Project Structure

```text
lux-cafe/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── data/
│   │   └── assets/
│   ├── package.json
│   ├── package-lock.json
│   └── index.html
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/luxcafe/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── entity/
│   │   │   │       ├── enums/
│   │   │   │       ├── exception/
│   │   │   │       ├── repository/
│   │   │   │       ├── security/
│   │   │   │       └── service/
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   │
│   │   └── test/
│   │
│   └── pom.xml
│
├── postman/
│
└── README.md
```

---

## ✨ Key Features

### 1. Customer Ordering System

- Browse available food items without authentication.
- View food categories and menu details.
- Search and filter food items.
- Select restaurant tables.
- Add food items to the cart.
- Customize food selections.
- Calculate order pricing dynamically.
- Place dine-in orders.
- Complete order payments.
- Track order status.

**Note:** Customer login and registration are not required.

### 2. Authentication & Security

- Spring Security integration.
- JWT-based authentication.
- Secure token generation and validation.
- Role-based authorization.
- Protected REST API endpoints.
- Separate authentication for Admin, Kitchen, and Waiter.
- Access control based on assigned user roles.

### 3. Food & Menu Management

- Create and manage food categories.
- Add, update, and delete food items.
- Search food items.
- Filter food items by category.
- Manage food availability.
- Support VEG and NON_VEG food types.
- Support food customization and pricing.

### 4. Order Management

- Create customer orders.
- Retrieve order details.
- Manage individual order items.
- Track order status.
- Update order processing status.
- Associate orders with restaurant tables.
- Process orders through the kitchen and waiter workflow.

### 5. Payment Management

- Manage customer payments.
- Validate transaction IDs.
- Track payment status.
- Associate payments with customer orders.
- Verify payment completion before kitchen preparation.

### 6. Admin Management

The Admin module provides centralized control over restaurant operations.

Features include:

- Secure admin login.
- Admin dashboard.
- Total order statistics.
- Customer statistics.
- Food item statistics.
- Revenue overview.
- Order status monitoring.
- Menu management.
- Restaurant table management.
- Restaurant operational management.

### 7. Restaurant Table Management

- Manage restaurant tables.
- Track table availability.
- Associate customer orders with tables.
- Support dine-in order processing.

### 8. Kitchen Management

The Kitchen module manages incoming orders and food preparation.

Features include:

- Secure kitchen login.
- View incoming orders.
- View ordered food items.
- Manage kitchen order queues.
- Update individual food preparation statuses.
- Mark food items as `PREPARING`.
- Mark food items as `READY`.

### 9. Waiter Management

The Waiter module coordinates prepared food delivery.

Features include:

- Secure waiter login.
- View ready food items.
- Receive ready-order notifications.
- Track unread notifications.
- View prepared order details.
- Collect prepared food.
- Serve food to customers.
- Update serving status.

---

## 👥 User Roles & Responsibilities

| User Role | Responsibilities |
|---|---|
| Admin | Manages restaurant operations, menu, tables, orders, and dashboard statistics. |
| Kitchen | Receives incoming orders and manages food preparation. |
| Waiter | Receives ready-order notifications and serves prepared food. |
| Customer | Browses the menu, selects tables, places orders, and completes payments without login. |

---

## 🔄 Restaurant Order Workflow

The application follows an integrated restaurant dine-in workflow.

```text
          CUSTOMER
              |
              v
       Select Restaurant Table
              |
              v
          Browse Menu
              |
              v
       Select Food Items
              |
              v
          Add to Cart
              |
              v
          Place Order
              |
              v
        Complete Payment
              |
              v
       Order Sent to Kitchen
              |
              v
           KITCHEN
              |
              v
       Receive Incoming Order
              |
              v
       Prepare Food Items
              |
              v
           PREPARING
              |
              v
             READY
              |
              v
       Waiter Notification
              |
              v
            WAITER
              |
              v
       Collect Prepared Food
              |
              v
         Serve Customer
              |
              v
        Complete Order
```

This workflow connects customer ordering, kitchen preparation, and waiter service through the backend order management system.

---

## 🗄️ Database Configuration

The application uses MySQL for persistent data storage.

### Step 1: Start MySQL Server

Make sure your MySQL server is running.

### Step 2: Create the Database

Execute the following SQL command:

```sql
CREATE DATABASE lux_cafe_db;
```

### Step 3: Configure Environment Variables

Configure your database credentials using PowerShell:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/lux_cafe_db"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

The backend reads these environment variables through Spring Boot configuration.

### Step 4: Configure JWT Secret

Configure the JWT signing secret using the environment variable expected by your backend security configuration.

Use a sufficiently strong secret and never commit actual secret values to GitHub.

---

## ⚙️ Installation & Setup

### Prerequisites

Install the following software:

- Node.js and npm
- Java JDK 17 or above
- Apache Maven
- MySQL Server 8
- Postman (optional, for API testing)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Danielluxmor/lux-cafe.git
```

Navigate to the project:

```bash
cd lux-cafe
```

### 2. Start the Backend

Open a separate terminal.

Navigate to the backend directory:

```bash
cd backend
```

Configure the database environment variables.

Build the application:

```bash
mvn clean install
```

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 3. Start the Frontend

Open another terminal.

Navigate to the frontend directory:

```bash
cd frontend
```

Install the required dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔗 API Documentation

The backend exposes RESTful APIs for customer ordering, authentication, food management, payments, administration, kitchen operations, and waiter services.

### Example API Endpoints

| Module | Endpoint | Method |
|---|---|---|
| Authentication | `/api/auth/login` | POST |
| Food Items | `/api/food-items` | GET |
| Available Food Items | `/api/food-items/available` | GET |
| Categories | `/api/categories` | GET |
| Orders | `/api/orders` | GET |
| Admin Dashboard | `/api/admin/dashboard` | GET |
| Kitchen Orders | `/api/kitchen/...` | GET |
| Waiter Notifications | `/api/waiter/notifications/unread/count` | GET |

**Authentication:** Protected endpoints require a valid JWT token and appropriate role permissions.

For complete request and response examples, use the Postman collection provided in the project repository, where available.

---

## 🧪 Testing & Validation

The application can be tested using Postman and the browser.

### Authentication Testing

Verify login functionality for:

- Admin
- Kitchen
- Waiter

### Backend Testing

- REST API response validation.
- Database connectivity.
- Food item retrieval.
- Order creation.
- Payment validation.
- Order status updates.
- JWT authentication.
- Role-based authorization.
- Kitchen and waiter operations.

### Build Validation

Backend:

```bash
mvn clean package
```

Frontend:

```bash
npm run build
```

---

## 🔐 Security Considerations

- JWT-based authentication.
- Role-based endpoint protection.
- Secure password handling.
- Database credentials managed through environment variables.
- Sensitive configuration excluded from source control.
- Protected administrative and staff operations.

---

## 🚀 Future Enhancements

The following improvements can be considered for future releases:

- Real-time order status updates.
- WebSocket-based kitchen and waiter notifications.
- Advanced sales reports and analytics.
- Payment gateway integration.
- Enhanced inventory management.
- Customer order history.
- Advanced restaurant table reservation.
- Improved kitchen display system.
- Automated deployment and CI/CD pipeline.

---

## 🎯 Project Objective

Lux Cafe aims to improve restaurant operational efficiency by integrating customer ordering, food preparation, payment management, and waiter coordination into a centralized digital platform.

The system reduces manual coordination between restaurant staff and provides a structured workflow for managing dine-in orders.

---

## 👨‍💻 Contributors

**Frontend Development:** Daniel A

**Backend Development:** Shajahan

**Project:** Lux Cafe Restaurant Management System

**Repository:** https://github.com/Danielluxmor/lux-cafe

---

### License

This project is developed for educational and demonstration purposes.