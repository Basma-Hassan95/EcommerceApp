# 🛍️ ShopEase — E-Commerce Mobile App

A full-stack e-commerce mobile application built with **React Native (Expo)** and **Node.js**, featuring a complete shopping experience from browsing to checkout.

---

## 📱 Screenshots

| Home | Product Detail | Cart |
|------|---------------|------|
| ![Home](./assets/home.jpeg) | ![Detail](./assets/detail.jpeg) | ![Cart](./assets/cart.jpeg) |

| Wishlist | Register | Profile |
|----------|----------|---------|
| ![Wishlist](./assets/wishlist.jpeg) | ![Register](./assets/register.jpeg) | ![Profile](./assets/profile.jpeg) |

| Drawer | Shopping Bag | Delivery Address |
|--------|-------------|-----------------|
| ![Drawer](./assets/drawer.jpeg) | ![ShoppingBag](./assets/shoppingbag.jpeg) | ![Address](./assets/deliveryaddress.jpeg) |

---

## 🎥 Demo Video

[▶️ Watch Full Demo](https://drive.google.com/file/d/1UsA1alGvvWuKNaRRwK3MkrVfqAFcxhdv/view?usp=sharing)

---

## ✨ Features

- 🔐 **Authentication** — JWT-based Signup/Login with AsyncStorage
- 🏠 **Home Screen** — Hero banner, category filter, product grid
- 🛍️ **Shop Screen** — Search, filter by category/price, sort products
- 📦 **Product Details** — Image, size selector, wishlist, add to cart
- 🛒 **Cart** — Add/remove/update quantity, real-time total
- ❤️ **Wishlist** — Save favorite products
- 💳 **Checkout Flow** — Bag review → Address → Payment → Success
- 📋 **Orders History** — View past orders from backend
- 👤 **Profile** — Real user data from auth
- 🗂️ **Drawer + Tab Navigation** — Smooth navigation experience

---

## 🛠️ Tech Stack

### Frontend
| Technology | Usage |
|---|---|
| React Native + Expo | Mobile app framework |
| NativeWind (Tailwind CSS) | Styling |
| React Navigation | Stack, Tab, Drawer navigation |
| Context API | Cart, Wishlist, Auth state |
| AsyncStorage | JWT token storage |

### Backend
| Technology | Usage |
|---|---|
| Node.js + Express | REST API server |
| MongoDB Atlas | Database |
| Mongoose | ODM |
| JWT | Authentication |
| Railway | Deployment |

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- Expo CLI
- Android/iOS device or emulator

### Installation

```bash
# Clone the repo
git clone https://github.com/Basma-Hassan95/EcommerceApp-main.git
cd EcommerceApp-main

# Install dependencies
npm install

# Start the app
npx expo start
```

### Backend
Live API: `https://ecommerce-backend-production-f2c1.up.railway.app/api`

---

## 📂 Project Structure

```
src/
├── screens/          # All app screens
├── contexts/         # AuthContext, CartContext, WishlistContext
├── services/         # api.js — all backend calls
├── components/       # ProductCard, DrawerContent
└── constants/        # categories
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register new user |
| POST | `/auth/login` | Login user |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get single product |
| GET | `/cart` | Get user cart |
| POST | `/cart/add` | Add to cart |
| PUT | `/cart/update` | Update cart item |
| DELETE | `/cart/remove` | Remove from cart |
| POST | `/orders/place` | Place order |
| GET | `/orders/history` | Get order history |

---

## 👩‍💻 Developer

**Basma Hassan**
[GitHub](https://github.com/Basma-Hassan95)
