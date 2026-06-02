# Spring Street Engineering Internship Assignment

This repository contains both the **Backend Engineering Assignment** and **Frontend Engineering Assignment** submissions for Spring Street.

---

# Live Deployments

## Frontend

Live URL:

https://spring-street-assignment-wp5f.vercel.app/

The frontend is built using:

* Next.js
* TypeScript
* TailwindCSS
* Framer Motion
* Recharts

It focuses on:

* UI/UX improvements
* Product storytelling
* Responsive design
* Financial data visualization
* Animations and interactions

---

## Backend

Live URL:

https://spring-street-assignment.vercel.app/

The backend is built using:

* FastAPI
* SQLAlchemy
* NeonDB (PostgreSQL)
* Yahoo Finance API
* APScheduler

---

# Testing the Backend

The easiest way to test the backend is through FastAPI Swagger.

Open:

```txt
https://spring-street-assignment.vercel.app/docs
```

Swagger automatically exposes all API endpoints.

---

## Suggested Testing Flow

### 1. Health Check

```http
GET /
```

Expected:

```json
{
  "message": "Spring Street backend running"
}
```

---

### 2. Create Sample Product

```http
POST /seed
```

Creates:

```txt
Global Growth Prisma
```

---

### 3. Seed Holdings

```http
POST /seed-holdings
```

Reads holdings from:

```txt
portfolio.json
```

Fetches:

* company name
* sector
* country

using Yahoo Finance and stores them in PostgreSQL.

---

### 4. Generate Portfolio Price History

```http
POST /seed-price-history
```

Creates portfolio NAV history from all holdings.

---

### 5. Compute Exposure Data

```http
POST /compute-exposure
```

Calculates:

* country exposure
* sector exposure

---

### 6. Retrieve Product

```http
GET /products/global-growth-prisma
```

---

### 7. Retrieve Holdings

```http
GET /products/global-growth-prisma/holdings
```

---

### 8. Retrieve Price History

```http
GET /products/global-growth-prisma/price-history
```

---

### 9. Retrieve Country Exposure

```http
GET /products/global-growth-prisma/country-exposure
```

---

### 10. Retrieve Sector Exposure

```http
GET /products/global-growth-prisma/sector-exposure
```

---

# Database Note

The deployed backend uses my personal NeonDB PostgreSQL instance.

The deployed APIs are connected to this database and contain the seeded sample data used for demonstration and testing.

Since the database is shared for deployment purposes:

* Data may change over time
* Seed endpoints can refresh data
* Portfolio holdings and analytics are generated dynamically

For a local setup, create your own Neon PostgreSQL database and update the environment variables accordingly.

---

# Repository Structure

```txt
Springstreet/
│
├── README.md
│
├── Backend/
│   ├── README.md
│   ├── requirements.txt
│   ├── portfolio.json
│   ├── .env
│   └── app/
│
└── frontend/
    ├── README.md
    ├── package.json
    ├── app/
    ├── components/
    └── public/
```

---

# Backend Setup

Navigate to:

```bash
cd Backend
```

Create virtual environment:

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create:

```txt
Backend/.env
```

Example:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require
```

Run:

```bash
uvicorn app.main:app --reload
```

Swagger:

```txt
http://127.0.0.1:8000/docs
```

---

## Backend Documentation

Detailed backend architecture, API documentation, schema explanations, and design decisions are available in:

```txt
Backend/README.md
```

The backend README covers:

* project architecture
* folder structure
* database schema
* API endpoints
* Yahoo Finance integration
* scheduler workflow
* design decisions
* assumptions
* future improvements

---

# Frontend Setup

Navigate to:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Frontend:

```txt
http://localhost:3000
```

---

## Frontend Documentation

Frontend-specific implementation details, component structure, and setup instructions are available in:

```txt
frontend/README.md
```

---

# Architecture Overview

```txt
portfolio.json
        ↓
FastAPI Backend
        ↓
Yahoo Finance Enrichment
        ↓
Neon PostgreSQL
        ↓
Portfolio Analytics
        ↓
REST APIs
        ↓
Next.js Frontend
        ↓
Interactive Financial Experience
```

---

# Key Features

## Backend

* Product metadata management
* Dynamic holdings ingestion
* Yahoo Finance integration
* Portfolio NAV generation
* Country exposure analytics
* Sector exposure analytics
* Scheduled refresh pipeline
* Swagger documentation

## Frontend

* Modern responsive design
* Animated interactions
* Financial data visualization
* Product storytelling
* Portfolio factsheet experience
* Mobile-friendly layouts

---

# Submission

Both assignments have been completed within a single repository:

* Backend Engineering Assignment
* Frontend Engineering Assignment

Live deployments are available through the links above.
