# 🛒 Omni-Mart

📎 **Project Name:** Omni-Mart

📌 **Project Overview:**
Omni-Mart is an e-commerce website where shoppers can browse eight departments, search and sort products, save favourites, fill a cart, create an account and place orders. Cart and wish list are saved in the browser and in the database, so they follow the user to any device.

👥 **Team Members:**
- Zyad Ashraf
- Ali Mohsen
- Abdallah Tarek
- Mohamed Raaft

🎓 **Instructor:** Hesham Mohamed

⚒️ **Technologies Used:**
- Front-end: React 19, Vite, Bootstrap 5, React Router
- Back-end: Node.js, Express 5
- Database: MongoDB Atlas (Mongoose)
- Auth: JWT, bcryptjs
- Products data: DummyJSON API
- State: Context API (CartContext, WishlistContext), localStorage

🎯 **Project Objectives:**
- Build a full-stack e-commerce site as the DEPI graduation project (React front-end track)
- Give users a smooth shopping flow: browse, search, filter, cart, checkout
- Secure sign up and login with hashed passwords and JWT
- Save accounts, carts, wish lists and orders online in MongoDB Atlas

📦 **Project Scope:**
- Sign up / log in
- 8 departments, 190+ products with images, reviews, stock and related products
- Search, sort, "on sale" filter and pagination
- Product details with image gallery
- Cart and wish list (local + database, merged on login)
- Protected checkout and orders page, payment is cash on delivery

📅 **Project Plan (5 Weeks):**
- Week 1: Requirements, UI design and project setup
- Week 2: Product pages, search and filters
- Week 3: Cart and wish list
- Week 4: Back-end, authentication and MongoDB
- Week 5: Checkout, orders, testing and deployment

🔗 **Project Link:** https://omnimart-shop.vercel.app/ | https://github.com/zyqww0/OMNIMART

---

## Technical Details

An e-commerce website built as a DEPI graduation project (React front-end track).
Shoppers can browse eight departments, search, save favourites, fill a cart,
create an account and place orders.

- **client/**  React 19 + Vite + Bootstrap 5 + React Router (same stack as the track projects)
- **server/**  Express 5 + MongoDB Atlas (Mongoose) + JWT login (same structure as the `express-auth` project)

## Features

| Feature | How it works |
|---|---|
| Sign up / log in | Express API, password hashed with bcryptjs, JWT token saved in `localStorage` |
| Accounts saved online | MongoDB Atlas (free cloud database) |
| Products | Free [DummyJSON](https://dummyjson.com/docs/products) API (190+ products, images, reviews) |
| Search, sort, "on sale" filter, pagination | Done in React, the filters live in the URL |
| Product details | Image gallery, stock, reviews, related products |
| Cart | `CartContext`; saved in `localStorage` and in the database when logged in |
| Wish list | `WishlistContext`; same idea as the cart |
| Checkout + orders | Protected pages, orders are saved in MongoDB, payment is cash on delivery |

When a user logs in, the cart and wish list saved in the database are merged with
the ones in the browser, so they follow the user to another device.

## How to run it

You need Node.js 18+ and a free MongoDB Atlas account.

### 1. Install

```bash
cd server
npm install

cd ../client
npm install
```

### 2. Create the online database (MongoDB Atlas, free)

1. Sign up at https://www.mongodb.com/atlas and create a **free (M0)** cluster.
2. **Database Access** → Add a database user (username + password). Remember them.
3. **Network Access** → Add IP address → **Allow access from anywhere** (`0.0.0.0/0`).
4. **Database** → Connect → Drivers → copy the connection string.
5. In the `server` folder copy `.env.example` to `.env` and fill it:

```env
PORT = 4000
DB_URL = mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/omnimart?retryWrites=true&w=majority
JWT_SECRET = any_long_random_text
CLIENT_URL = http://localhost:5173
```

Replace `myuser` and `mypassword` with your database user. Note the `/omnimart`
before the `?`, that is the name of the database. The collections (`users`, `orders`)
are created automatically the first time you use the site.

If your password has special characters like `@` or `#`, change the password to
letters and numbers only (simplest), or URL-encode it.

### 3. Start both apps (two terminals)

```bash
# terminal 1
cd server
npm run dev        # http://localhost:4000

# terminal 2
cd client
npm run dev        # http://localhost:5173
```

You should see `Database Connected` in the first terminal. Open http://localhost:5173,
create an account, and look at your cluster in Atlas → Browse Collections: the user is there.

If the backend runs somewhere else, copy `client/.env.example` to `client/.env`
and change `VITE_API_URL`.

## Pushing to GitHub

The root `.gitignore` already excludes `node_modules`, `dist` and `.env`.
**Never commit the `.env` file**, it contains your database password.

```bash
git init
git add .
git commit -m "Omni-Mart graduation project"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

## Project structure

```
omni-mart/
├── client/
│   └── src/
│       ├── components/   Navbar, Footer, ProductCard, Rating, Pagination, ProtectedRoute...
│       ├── context/      AuthContext, CartContext, WishlistContext
│       ├── data/         categories.js (our 8 departments -> DummyJSON categories)
│       ├── pages/        Home, Products, Details, Cart, Wishlist, Checkout, Orders, Login, Register
│       ├── services/     axios calls: products, auth, user (cart/wishlist), orders
│       └── utils/        price.js (discounts, shipping fee)
└── server/
    ├── config/db.js            connect to MongoDB
    ├── models/                 user.js (with cart + wishlist), order.js
    ├── routes/                 auth.js, user.js, orders.js
    ├── middlewares/            auth.middleware.js (checks the JWT)
    ├── app.js                  express setup
    └── server.js               connects the database and starts listening
```

## API (all start with `/api`)

| Method | Route | Needs login | What it does |
|---|---|---|---|
| POST | `/auth/register` | no | create account, returns token |
| POST | `/auth/login` | no | returns token |
| GET | `/auth/me` | yes | who is logged in (used on page refresh) |
| GET | `/user/data` | yes | saved cart + wish list |
| PUT | `/user/cart` | yes | save the cart |
| PUT | `/user/wishlist` | yes | save the wish list |
| POST | `/orders` | yes | place an order (totals are calculated on the server) |
| GET | `/orders` | yes | my orders |

## Ideas to improve it later

- Check product prices on the server (right now the order trusts the prices sent by the browser).
- Admin role to manage orders (the `role` field already exists in the user model).
- Online payment, product reviews written by users, password reset by email.
- Deploy: the client on Netlify/Vercel and the server on Render, then set `VITE_API_URL` and `CLIENT_URL`.
