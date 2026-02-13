# QuickFynd Backend (Node.js)

Backend API for quickfynd.com ecommerce website using Express + MongoDB.

## Features
- JWT authentication
- Product and category management
- Cart management
- Order creation and tracking
- Role-based admin endpoints

## Setup
1. Copy `.env.example` to `.env`
2. Install dependencies:
   - `npm install`
3. Start in development mode:
   - `npm run dev`

## Base URL
- `http://localhost:5000/api/v1`
- `http://localhost:5000/api`

## Swagger Documentation
- `GET /api/docs.json`
- `GET /api/docs`

## Main API routes
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET /categories`
- `POST /categories` (admin)
- `GET /products`
- `POST /products` (admin)
- `GET /cart`
- `POST /cart/items`
- `POST /orders`
- `GET /orders/my`

## Master Checklist Routes
All checklist APIs are scaffolded under `/api` with:
- request validation
- auth guards
- role checks (admin where required)
- standardized JSON responses
