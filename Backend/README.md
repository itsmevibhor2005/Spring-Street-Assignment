# Spring Street – Backend Engineering Internship Assignment

Backend system for powering the **Prisma factsheet / investment product experience**.

This project implements:

* Product metadata storage
* Portfolio holdings ingestion
* Yahoo Finance enrichment
* Portfolio price history computation
* Country exposure
* Sector exposure
* REST APIs using FastAPI
* Daily scheduled refresh pipeline

---

# Tech Stack

### Backend

* FastAPI

### Database

* NeonDB PostgreSQL

### ORM

* SQLAlchemy

### Validation / schemas

* Pydantic

### Market data

* Yahoo Finance (`yfinance`)

### Scheduling

* APScheduler

---

# Project Structure

```txt
springstreet-assignment/
│
├── app/
│   ├── main.py
│   │
│   ├── api/
│   │   └── products.py
│   │
│   ├── db/
│   │   ├── database.py
│   │   └── models.py
│   │
│   ├── schemas/
│   │   └── product.py
│   │
│   ├── services/
│   │   └── yahoo_service.py
│   │
│   └── tasks/
│       └── refresh_data.py
│
├── portfolio.json
├── requirements.txt
├── .env
├── .gitignore
└── README.md
```

---

# Setup Instructions

## 1. Clone repository

```bash
git clone <repo-url>
cd springstreet-assignment
```

---

## 2. Create virtual environment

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

---

## 3. Install dependencies

```bash
pip install -r requirements.txt
```

---

## 4. Create NeonDB database

Create a PostgreSQL database in Neon.

Copy the connection string.

Example:

```txt
postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require
```

---

## 5. Create `.env`

In project root:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require
```

---

## 6. Run server

```bash
uvicorn app.main:app --reload
```

Server starts on:

```txt
http://127.0.0.1:8000
```

Swagger docs:

```txt
http://127.0.0.1:8000/docs
```

---

# Data Source

Portfolio holdings are stored in:

## `portfolio.json`

Example:

```json
[
  { "ticker": "AAPL", "weight": 15 },
  { "ticker": "MSFT", "weight": 14 },
  { "ticker": "GOOGL", "weight": 12 }
]
```

Yahoo Finance enriches each ticker with:

* company name
* sector
* country
* price history

---

# Database Schema

## products

Stores investment products.

| column      | type    |
| ----------- | ------- |
| id          | integer |
| name        | varchar |
| slug        | varchar |
| description | varchar |

---

## holdings

Stores holdings for a product.

| column       | type    |
| ------------ | ------- |
| product_id   | integer |
| ticker       | varchar |
| company_name | varchar |
| weight       | float   |
| sector       | varchar |
| country      | varchar |

---

## price_history

Stores product-level portfolio NAV.

| column       | type    |
| ------------ | ------- |
| product_id   | integer |
| date         | date    |
| nav          | float   |
| daily_return | float   |

---

## country_exposure

Stores country allocations.

| column     | type    |
| ---------- | ------- |
| product_id | integer |
| country    | varchar |
| weight     | float   |

---

## sector_exposure

Stores sector allocations.

| column     | type    |
| ---------- | ------- |
| product_id | integer |
| sector     | varchar |
| weight     | float   |

---

# API Endpoints

---

## GET `/`

Health check.

Response:

```json
{
  "message": "Spring Street backend running"
}
```

---

## POST `/seed`

Creates sample product.

---

## POST `/seed-holdings`

Reads `portfolio.json`

Fetches Yahoo Finance

Stores holdings

---

## POST `/seed-price-history`

Fetches historical prices for all holdings

Computes weighted portfolio NAV

Stores in `price_history`

---

## POST `/compute-exposure`

Computes:

* country exposure
* sector exposure

Stores results

---

## GET `/products`

Returns all products

---

## GET `/products/{slug}`

Returns one product

Example:

```txt
/products/global-growth-prisma
```

---

## GET `/products/{slug}/holdings`

Returns holdings

---

## GET `/products/{slug}/price-history`

Returns portfolio NAV history

---

## GET `/products/{slug}/country-exposure`

Returns country allocation

---

## GET `/products/{slug}/sector-exposure`

Returns sector allocation

---

# System Flow

```txt
portfolio.json
        ↓
FastAPI seed-holdings
        ↓
Yahoo Finance enrichment
        ↓
Neon PostgreSQL
        ↓
Compute portfolio NAV
        ↓
Compute exposures
        ↓
REST API
        ↓
Swagger / frontend
```

---

# Scheduler

Daily refresh is handled by APScheduler.

Configured in:

```txt
app/tasks/refresh_data.py
```

Runs once daily.

Pipeline:

* read holdings
* fetch Yahoo Finance
* update holdings
* refresh NAV
* recompute exposure

---

# Design Decisions

## FastAPI

Chosen for:

* simple REST API
* automatic Swagger docs
* fast iteration

---

## NeonDB

Chosen because:

* managed PostgreSQL
* serverless
* simple setup

---

## JSON-based portfolio input

Chosen because:

* easy to edit
* realistic ETL source
* avoids hardcoded holdings

---

## Separate service layer

Yahoo Finance integration isolated in:

```txt
services/yahoo_service.py
```

Keeps API routes clean.

---

# Assumptions

* Yahoo Finance is used as market-data source
* portfolio weights are representative demo allocations
* weights sum to 100%
* NAV computed as weighted portfolio value

---

# Future Improvements

Possible extensions:

* multiple Prisma products
* caching
* background workers
* retries
* pagination
* auth
* deployment
* holding-level historical prices

---

# Submission Notes

This project focuses on:

* backend architecture
* clean schema design
* ETL/data pipeline thinking
* API design
* maintainability

The goal was to design a scalable backend foundation for powering an investment factsheet / product experience.
