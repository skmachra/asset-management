# Submission Deliverables

## Deliverable 1: Working Application

### Live Application

* Frontend: [https://asset-management-sandy.vercel.app/](https://asset-management-sandy.vercel.app/)
* Backend API: [https://asset-management-ausk.onrender.com/](https://asset-management-ausk.onrender.com/)

The deployed application demonstrates all required functionality including authentication, inventory management, asset booking, approval workflows, issue/return management, analytics dashboard, QR-based asset operations, and Dockerized development support.

---

## Deliverable 2: Design Document

### Design Document PDF

* [DESIGN_DOCUMENT.pdf](DESIGN_DOCUMENT.pdf)

The design document includes:

* Problem Understanding
* System Architecture
* Database Schema
* Entity Relationship Diagram (ERD)
* API Overview
* Design Decisions

---

## Deliverable 3: Public GitHub Repository

This repository contains:

* Source Code
* Configuration Files
* Database Scripts
* Documentation
* Docker Configuration

The project is fully reproducible using the setup instructions provided below.

---

## Deliverable 4: README.md

[README.md](README.md)


---

## Deliverable 5: Demonstration Video

### Demo Video

* Google Drive: [Demo Video](https://drive.google.com/file/d/17G1NyQox5Y5C10pvo3xVBYDU3rIO4CNx/view?usp=sharing)



# Smart Asset Management and Resource Allocation Platform

A full-stack Asset Management and Resource Allocation Platform designed to streamline inventory tracking, asset booking, approval workflows, resource allocation, utilization monitoring, and operational analytics.

The platform provides a centralized system for managing shared organizational resources such as cameras, audio equipment, lighting systems, costumes, stage props, and event infrastructure.

---

## Project Overview

Organizations often struggle with managing shared resources through spreadsheets, manual records, and fragmented communication channels. This platform addresses these challenges by providing a modern web-based solution for:

* Asset Inventory Management
* Resource Discovery and Booking
* Approval Workflows
* Asset Issue and Return Tracking
* Utilization Analytics
* Borrowing History Management
* QR Code-Based Asset Operations

The system supports both administrators and resource consumers through role-based access control.

---

## Technology Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* Recharts
* Lucide React
* HTML5 QR Code

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* QRCode
* Multer
* Node Cron

### DevOps

* Docker
* Docker Compose

---

## Key Features

### Authentication & Authorization

* User Registration
* User Login
* JWT Authentication
* Role-Based Access Control
* Protected Routes

### Inventory Management

Administrators can:

* Add Assets
* Edit Assets
* Delete Assets
* Manage Inventory Quantities
* Upload Asset Images
* Categorize Assets

### Asset Discovery

Users can:

* Browse Available Assets
* Search Assets
* Filter Assets by Category
* View Asset Availability

### Booking System

Users can:

* Request Assets
* Specify Quantity
* Set Booking Duration
* Provide Usage Purpose
* Track Request Status

### Approval Workflow

Administrators can:

* Review Requests
* Approve Requests
* Reject Requests

Inventory is automatically updated during approvals.

### Issue & Return Management

Administrators can:

* Issue Approved Assets
* Process Asset Returns
* Track Active Allocations

### Overdue Detection

Automatic overdue detection using scheduled background jobs.

### Analytics Dashboard

Provides insights into:

* Total Assets
* Available Inventory
* Active Bookings
* Overdue Assets
* Most Used Assets
* Asset Categories
* Booking Trends

### Borrowing History

Users can:

* View Active Requests
* View Previous Borrowings
* Track Returned Assets

### QR Code Asset Management

Each asset receives a unique QR code.

Administrators can:

* Generate QR Codes
* Scan Assets
* View Asset Information
* Perform Quick Operations

### Dockerized Development Environment

Run the entire application using Docker Compose.

---

## Project Structure

```text
asset-management/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── api/
│   │   └── context/
│   │
│   └── public/
│
├── Dockerfile.backend
├── Dockerfile.frontend
├── docker-compose.yml
├── DESIGN_DOCUMENT.md
└── README.md
```

---

## Environment Variables

### Backend (.env)

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000
```

---

## Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/skmachra/asset-management.git

cd asset-management
```

---

### 2. Backend Setup

```bash
cd backend

npm install
```

Create:

```env
.env
```

Run:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

### 3. Frontend Setup

```bash
cd frontend

npm install
```

Create:

```env
.env
```

```env
VITE_API_URL=http://localhost:5000/api
```

Run:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Docker Setup

### Prerequisites

* Docker Desktop
* Docker Compose

### Run Application

From project root:

```bash
docker compose up --build
```

### Stop Application

```bash
docker compose down
```

### Access Application

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

---

## User Roles

### Administrator

* Manage Assets
* Approve Requests
* Reject Requests
* Issue Assets
* Process Returns
* Scan QR Codes
* Access Analytics Dashboard

### User

* Browse Assets
* Submit Booking Requests
* Track Request Status
* View Borrowing History

---

## Analytics Provided

* Total Assets
* Available Assets
* Active Allocations
* Overdue Assets
* Most Frequently Used Assets
* Asset Category Distribution
* Booking Trends Over Time

---

## Deliverables Included

* Source Code
* Configuration Files
* Database Scripts
* Design Documentation
* Docker Configuration
* Project Documentation

---

## Future Enhancements

* Email Notifications
* In-App Notifications
* Asset Maintenance Tracking
* Audit Logs
* Multi-Organization Support
* Advanced Reporting

---
