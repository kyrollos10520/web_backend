# 🛒 Kero Luxe — Backend API

RESTful API for the Kero Luxe e-commerce platform. Built with **Node.js**, **Express**, and **MongoDB**.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Server](#running-the-server)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Database Schema](#database-schema)
- [API Documentation](#api-documentation)

---

## Overview

The backend provides a secure REST API that handles user authentication, product management, shopping cart, order processing, notifications, and business analytics for the Kero Luxe e-commerce store.

### Entities
- **User** — registers, logs in, manages profile
- **Product** — listed items with inventory, images, categories, and reviews
- **Cart** — holds user's selected products before checkout
- **Order** — completed purchase with shipping, payment, and status tracking
- **Notification** — order status change alerts sent to users
- **Dashboard** — admin analytics (revenue, orders, users, low stock)

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Node.js | Runtime environment |
| Express | Web framework |
| MongoDB | Database |
| Mongoose | ODM (Object Document Mapper) |
| JWT (jsonwebtoken) | Authentication tokens |
| Bcrypt | Password hashing |
| Multer | File/image uploads |
| Dotenv | Environment variable management |
| CORS | Cross-origin request handling |
| Swagger (swagger-jsdoc + swagger-ui-express) | API documentation |

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/) v9+
- [MongoDB Atlas](https://www.mongodb.com/atlas) account or local MongoDB instance

---

## Installation

```bash
# Clone the repository
git clone https://github.com/kyrollos10520/kero-luxe-backend.git
cd kero-luxe-backend

# Install dependencies
npm install
```

---

## Environment Variables

Create a `.env` file in the root of the project:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/keroluxe
JWT_SECRET=your_super_secret_key_here
```

> ⚠️ Never commit your `.env` file. It is already in `.gitignore`.

---

## Running the Server

```bash
# Start in production mode
npm start

# Start with auto-restart (development)
npm run dev
```

Server runs at: `http://localhost:3000`

Swagger API docs available at: `http://localhost:3000/api-docs`

---

## Project Structure

```
src/
├── app.js                    # Express app setup, middleware, routes
├── server.js                 # Entry point — connects DB and starts server
│
├── models/
│   ├── user.model.js         # User schema (name, email, password, role)
│   ├── Product.model.js      # Product schema (inventory, images, reviews)
│   ├── Cart.model.js         # Cart schema (items, quantities, prices)
│   ├── Order.model.js        # Order schema (items, shipping, totals, status)
│   └── Notification.model.js # Notification schema (order status changes)
│
├── controllers/
│   ├── auth.controller.js    # Register, Login
│   ├── user.controller.js    # Get user, update profile, upload picture
│   ├── Product.controller.js # CRUD, search, filter, reviews, inventory alerts
│   ├── Cart.controller.js    # Add, remove, update quantity, order summary
│   ├── Order.controller.js   # Checkout, order history, status tracking
│   └── Dashboard.controller.js # Admin stats
│
├── routes/
│   ├── auth.routes.js        # POST /api/auth/register, /login
│   ├── user.route.js         # GET/PATCH /api/users/:id
│   ├── Product.route.js      # CRUD /api/products
│   ├── Cart.route.js         # CRUD /api/carts
│   ├── Order.route.js        # /api/orders
│   └── Dashboard.route.js    # GET /api/dashboard/stats
│
├── middleware/
│   ├── authorize.js          # JWT verification middleware
│   ├── allowTo.js            # Role-based access control
│   └── upload.js             # Multer file upload config
│
└── utils/
    └── orderStatus.js        # Order status transition rules
```

---

## API Endpoints

### Auth — `/api/auth`
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/register` | Register new user | No |
| POST | `/login` | Login and receive JWT | No |

### Users — `/api/users`
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | Get all users | Admin |
| GET | `/:id` | Get user by ID | User |
| PATCH | `/:id` | Update name or profile picture | User |

### Products — `/api/products`
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | Get all active products | No |
| GET | `/:id` | Get product by ID (with reviews) | No |
| GET | `/search?name=` | Search products by name | No |
| GET | `/filter?category=` | Filter by category | No |
| GET | `/inventory/alerts` | Get low stock products | Admin |
| POST | `/` | Create product (with image) | Admin |
| PATCH | `/:id` | Update product (with image) | Admin |
| DELETE | `/:id` | Soft-delete (archive) product | Admin |
| POST | `/:id/review` | Add a review (must have purchased) | User |

### Cart — `/api/carts`
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/` | View current user's cart | User |
| POST | `/` | Add product to cart | User |
| PUT | `/:productId` | Update item quantity | User |
| DELETE | `/:productId` | Remove item from cart | User |
| GET | `/summary` | Get cart totals (subtotal, tax, shipping) | User |

### Orders — `/api/orders`
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/checkout` | Place order from cart | User |
| GET | `/history` | Get current user's orders | User |
| GET | `/notifications` | Get order status notifications | User |
| PATCH | `/notifications/:id/read` | Mark notification as read | User |
| GET | `/:id/status` | Track single order status | User |
| GET | `/` | Get all orders (with filters) | Admin |
| PATCH | `/:id/status` | Update order status | Admin |

### Dashboard — `/api/dashboard`
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/stats` | Revenue, orders, users, low stock alerts, latest orders | Admin |

---

## Authentication

The API uses **JWT (JSON Web Tokens)** for authentication.

### How it works:
1. User logs in via `POST /api/auth/login`
2. Server returns a signed JWT token (expires in 2 days)
3. Client includes the token in the `Authorization` header for protected routes:

```
Authorization: Bearer <your_token>
```

### Token payload:
```json
{
  "id": "user_mongodb_id",
  "role": "user | admin"
}
```

### Roles:
- `user` — can shop, manage cart, place orders, leave reviews
- `admin` — full access including product management and dashboard

---

## Database Schema

### User
```
name        String (required)
email       String (unique, required)
password    String (hashed with bcrypt)
profilePicture { url, public_id }
userRole    "user" | "admin" (default: "user")
```

### Product
```
name        String (required)
description String (required)
category    String (indexed)
price       Number (required)
brand       String (required)
taxRate     Number (default: 0.10)
inventory   { stockQuantity, lowStockThreshold }
images      [{ url, public_id }]
ratings     { average, count }
reviews     [{ user, rating, comment, createdAt }]
isActive    Boolean (soft delete flag)
```

### Cart
```
userId      ObjectId → User
items       [{ productId, price, quantity, taxRate }]
```

### Order
```
userId          ObjectId → User
items           [{ productId, name, image, price, quantity }]
shippingAddress { firstName, lastName, street, city, state, zipCode }
paymentInfo     { method, paymentStatus }
totals          { subtotal, tax, shipping, totalPrice }
orderStatus     "Processing" | "Shipped" | "Delivered" | "Cancelled"
paidAt          Date
deliveredAt     Date
```

### Notification
```
userId          ObjectId → User
orderId         ObjectId → Order
message         String
previousStatus  String
newStatus       String
isRead          Boolean (default: false)
```

---

## API Documentation

Interactive Swagger documentation is available when the server is running:

```
http://localhost:3000/api-docs
```

This provides a full interactive UI to test all endpoints with request/response examples.

---

## Scripts

```bash
npm start       # Start production server
npm run dev     # Start with nodemon (auto-restart on file changes)
npm test        # Run tests
npm run lint    # Run ESLint
```

---

## Making a User an Admin

Admin role must be set manually in MongoDB:

```js
// In MongoDB Shell or Compass
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { userRole: "admin" } }
)
```

Then log out and log back in to get a fresh token with the updated role.
