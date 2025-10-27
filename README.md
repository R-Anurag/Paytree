# Paytree Project

This repository contains a full-stack application named "Paytree", composed of an Express.js backend and two Next.js frontend applications.

## Project Structure

The project is organized into three main directories:

*   `express-backend/`: The backend API server.
*   `nextjs-frontend/`: The primary customer-facing frontend application.
*   `paytreedashboard/`: A separate Next.js application,serving as an administrative dashboard.

## 1. Express Backend (`express-backend/`)

### Description
A Node.js (Express.js) powered backend for the Paytree application. It handles user authentication, transactions, and other core business logic.

### Technologies Used
*   Node.js
*   Express.js
*   MongoDB (via Mongoose)
*   JWT for authentication
*   Bcrypt for password hashing
*   CORS for cross-origin requests
*   Dotenv for environment variable management
*   Twilio for OTP functionality

### Setup

1.  **Navigate to the backend directory**:
    ```bash
    cd express-backend
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Variables**: Create a `.env` file in the `express-backend/` directory with the following structure:
    ```
    # Tylt API Credentials (if applicable)
    API_KEY=your_tylt_api_key
    API_SECRET=your_tylt_api_secret

    # Application Settings
    NODE_ENV=development
    PORT=8080
    CLIENT_URL=http://localhost:3000
    JWT_SECRET=your_jwt_secret_key
    JWT_EXPIRES_IN=1h
    MONGO_URI=your_mongodb_connection_string

    # Twilio Credentials (for OTP functionality)
    TWILIO_SID=your_twilio_sid
    TWILIO_AUTH_TOKEN=your_twilio_auth_token
    TWILIO_WHATSAPP_NUMBER=your_twilio_whatsapp_number
    ```
    *Replace placeholder values with your actual credentials.*

### Running the Backend

To start the backend server in development mode (with `nodemon` for auto-reloading):
```bash
cd express-backend
npm run dev
```
The backend will typically run on `http://localhost:8080`.

## 2. Next.js Frontend (`nextjs-frontend/`)

### Description
The main frontend application built with Next.js, providing the user interface for Paytree.

### Technologies Used
*   Next.js 
*   React 
*   Tailwind CSS
*   Radix UI components
*   JWT Decode
*   QR Code generation (qrcode.react)
*   npm 

### Setup

1.  **Navigate to the frontend directory**:
    ```bash
    cd nextjs-frontend
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Variables**: Create a `.env.local` file in the `nextjs-frontend/` directory with the following structure:
    ```
    NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
    ```
    *This URL should point to your running backend API.*

### Running the Frontend

To start the frontend development server:
```bash
cd nextjs-frontend
npm run dev
```
The frontend will typically run on `http://localhost:3000`.

## 3. Paytree Dashboard (`paytreedashboard/`)

### Description
A separate Next.js application intended for administrative or dashboard functionalities.

### Technologies Used
*   Next.js (v16.0.0)
*   React (v19.2.0)
*   Tailwind CSS
*   Radix UI components
*   Recharts for data visualization
*   npm (preferred package manager)

### Setup

1.  **Navigate to the dashboard directory**:
    ```bash
    cd paytreedashboard
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Variables**: Check for a `.env.local` file in the `paytreedashboard/` directory. If it exists, configure any necessary API endpoints or other variables. (Based on current project state, no `.env.local` was found, but it might be needed for API calls).

### Running the Dashboard

To start the dashboard development server:
```bash
cd paytreedashboard
npm run dev
```
The dashboard will typically run on `http://localhost:3001` (or another available port if 3000 is taken by the main frontend).

---

**Note on Running Both Frontend and Backend**:
For the full application to function, both the `express-backend` and `nextjs-frontend` (and optionally `paytreedashboard`) servers need to be running concurrently. Open separate terminal windows for each application.
