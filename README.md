
```markdown
# Spring Boot & React E-Commerce Application with RBAC

A full-stack e-commerce web application that demonstrates user authentication, Role-Based Access Control (RBAC), and product management. Built with Spring Boot (Backend) and React (Frontend).

## 🚀 Features

- **User Authentication**: Secure login and registration using JWT (JSON Web Tokens).
- **Role-Based Access Control (RBAC)**:
  - **Admin**: Can create, update, and delete products.
  - **User**: Can only view products.
- **Single Sign-On (SSO)**: Integration ready with Google OAuth2.
- **User Profile Management**: Users can view their profiles.
- **Pre-loaded Data**: Automatically creates default users and products on startup.

## 🛠️ Tech Stack

### Backend
- **Java 17**
- **Spring Boot 3.1.0**
- **Spring Security** (JWT & OAuth2)
- **Spring Data JPA**
- **H2 Database** (In-memory)
- **Lombok**

### Frontend
- **React.js 18**
- **React Router DOM**
- **Axios**

## 📁 Project Structure

- `ecommerce-backend/`: Spring Boot application.
- `ecommerce-frontend/`: React application.

## ⚙️ Prerequisites

- **JDK 17** or later.
- **Node.js** and **npm**.
- **VS Code** or IntelliJ IDEA.

## 🏃 How to Run

### 1. Run the Backend (Spring Boot)

1. Navigate to the `ecommerce-backend` directory.
2. Run the application using your IDE or terminal:
   ```bash
   # For Mac/Linux
   ./mvnw spring-boot:run
   
   # For Windows
   .\mvnw spring-boot:run
   ```
3. The backend API will start on `http://localhost:8080`.
4. **H2 Database Console**: Access at `http://localhost:8080/h2-console`.
   - JDBC URL: `jdbc:h2:mem:testdb`
   - User: `sa`
   - Password: (leave empty)

### 2. Run the Frontend (React)

1. Navigate to the `ecommerce-frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```
4. The application will open automatically at `http://localhost:3000`.

## 👥 Default User Accounts

The application creates two users automatically on startup:

| Username | Password  | Role  | Permissions                      |
|----------|-----------|-------|----------------------------------|
| `admin`  | `admin123`| ADMIN | View, Create, Update, Delete Products |
| `user`   | `user123` | USER  | View Products only               |

## 🔒 Security Implementation

- **JWT**: Users authenticate to receive a JWT token.
- **Storage**: Token stored in browser `localStorage`.
- **Authorization**: Token sent in `Authorization` header for API requests.
- **Access Control**: `@PreAuthorize` annotations protect admin endpoints on the backend.

## 📝 API Endpoints

| Method | URL               | Access      | Description               |
|--------|-------------------|-------------|---------------------------|
| POST   | `/api/auth/login` | Public      | Authenticate user         |
| POST   | `/api/auth/register`| Public    | Register new user         |
| GET    | `/api/products`   | Authenticated| Get all products          |
| POST   | `/api/products`   | Admin       | Create new product        |
| DELETE | `/api/products/{id}`| Admin     | Delete a product          |
| GET    | `/api/auth/profile`| Authenticated| Get current user profile |

## 📄 License

This project is open-sourced under the MIT License.
```
