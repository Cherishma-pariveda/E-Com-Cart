Mock E-Commerce Cart (Vibe Commerce Screening)

A basic full-stack shopping cart app built using React + Node.js + Express with mock APIs and in-memory data.
This project demonstrates UI, API, and DB integration for e-commerce workflows — add/remove items, manage cart totals, and mock checkout (no real payments).

🚀 Tech Stack

Frontend: React (Vite)
Backend: Node.js + Express
Database: (Mock data / can use MongoDB or SQLite)
API: REST (JSON-based)

📁 Project Structure

E-Com/
│
├── E-Com-backend/            # Backend (Node.js + Express)
│   ├── data/
│   │   └── products.js       # Mock product data
│   ├── routes/
│   │   ├── product.js        # Product routes
│   │   └── cart.js           # Cart routes
│   ├── server.js             # Express server setup
│   └── package.json
│
└── E-Com-frontend/           # Frontend (React + Vite)
    ├── src/
    │   ├── api.js            # Axios setup
    │   ├── App.jsx           # Main App routes
    │   ├── context/
    │   │   └── CartContext.jsx  # Global cart state
    │   ├── components/
    │   │   └── ProductCard.jsx  # Product display card
    │   └── pages/
    │       ├── ProductsPage.jsx
    │       ├── CartPage.jsx
    │       └── CheckoutPage.jsx
    ├── index.html
    └── package.json


🧩 Features

✅ Product listing with mock data
✅ Add / remove items to cart
✅ Increase quantity for same item
✅ View total cart amount
✅ Mock checkout form (name, email)
✅ Displays receipt & timestamp
✅ Cart clears automatically after checkout
✅ Responsive design

Backend Setup (Node.js + Express)

1️⃣ Install dependencies
cd E-Com-backend
npm install express cors dotenv nodemon

2️⃣ Run server

npm run dev

3️⃣ API Endpoints

| Method     | Endpoint             | Description                                    |
| ---------- | -------------------- | ---------------------------------------------- |
| **GET**    | `/api/products`      | Get all mock products                          |
| **GET**    | `/api/cart`          | Get cart items + total                         |
| **POST**   | `/api/cart`          | Add `{ productId, qty }` to cart               |
| **DELETE** | `/api/cart/:id`      | Remove item from cart                          |
| **POST**   | `/api/cart/checkout` | Mock checkout; returns receipt and clears cart |


🎨 Frontend Setup (React + Vite)

1️⃣ Install dependencies

cd E-Com-frontend
npm install

2️⃣ Run React app
npm run dev

Make sure your backend (localhost:5000) is running before using the frontend.

🧠 How It Works

-Frontend fetches products from /api/products

-Clicking “Add to Cart” stores product in global context

-Cart page displays all items with total

-Checkout form posts data to /api/cart/checkout

-Backend returns a mock receipt (total + timestamp)

-Cart clears automatically on success

🧾 Sample Receipt Response

{
  "message": "Checkout successful",
  "receipt": {
    "total": 2499,
    "timestamp": "2025-11-07T15:21:48.742Z"
  }
}

🧰 Commands Summary

| Command       | Directory | Description           |
| ------------- | --------- | --------------------- |
| `npm run dev` | backend   | Start backend server  |
| `npm run dev` | frontend  | Start frontend (Vite) |
| `npm install` | both      | Install dependencies  |

👩‍💻 Author

Pariveda Cherishma
💼 Full Stack Developer Candidate — Vibe Commerce Screening