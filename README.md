# 🛍️ MyCart – Full-Stack E-Commerce Application

A complete **MERN-based eCommerce platform** featuring authentication, JWT authorization, role-based admin panel, payment integration, and advanced user features like cart, wishlist, orders, reviews, and profile management.  
Built for scalability, security, and real-world use — MyCart delivers the complete shopping experience.

---

## 🚀 Features

### 👥 Authentication & Authorization
- JWT-based **Access & Refresh Tokens**
- **Axios Interceptor** for automatic token refresh
- **Login / Register / Logout** with session persistence
- **Forgot / Reset Password** via **unique tokenized email link**
- **Role-based access** (`user`, `admin`)
- HTTP-only secure cookies for storing refresh tokens

### 🏠 Public Area
- View all products and categories without login
- Product search, category filter, and price sorting
- Product details with multiple images and reviews
- Add to cart and wishlist (guest cart supported)
- Responsive UI for mobile and desktop

### 💳 User Dashboard
- 🛒 **Cart Manager:** Add / remove / update quantity
- ❤️ **Wishlist Manager:** Add / remove favorite products
- 🧾 **Orders Manager:** View and track past orders
- ✍️ **Review Manager:** Add / edit / delete product reviews
- 👤 **Profile Editor:** Update profile, password, avatar, etc.
- 🏠 **Address Manager:** Add / edit shipping addresses
- 💰 **Razorpay Payment Integration:** (test mode)
- 🔔 **Toast notification:** Show alerts (Own React toast package, `d9-toast`)

### 🛠️ Admin Panel
- **Dashboard Overview:** Total sales, user count, top categories, and stock status
- **Product Management:** Add, edit, delete products with image upload
- **Banner Management:** Create and manage homepage banners
- **User Management:** View, edit, block/unblock users
- **Order Management:** Update order status (pending → shipped → delivered)
- **Stock & Sales Analytics:** Real-time visual overview
- Fully protected with **role-based routes**

### ☁️ File Storage & Uploads
- **Multer** for server-side uploads
- **Cloudinary CDN** for fast and optimized image delivery
- Automatic image compression and caching

---

## 💳 Payment Integration (Razorpay)

- Integrated **Razorpay Payment Gateway** in **test mode** for secure online payments.
- Users can make payments directly from the checkout page.
- Payment details (order ID, amount, status) are verified on the backend for security.
- Supports Razorpay’s test keys and webhook integration for order status updates.
- Payment records are linked to user orders and stored in MongoDB.

#### ⚙️ Razorpay Environment Variables
Add these to your **backend `.env`** file:

```bash
RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
```

#### 🧩 Flow Overview
1. User proceeds to checkout and clicks **Pay Now**.
2. Frontend sends the amount & order details to backend.
3. Backend creates a **Razorpay Order** using API.
4. Razorpay Checkout UI opens for payment.
5. On success, Razorpay sends a webhook and frontend callback.
6. Backend verifies the signature and updates order status to **Paid**.
7. User receives confirmation with order summary.

---

## 🧰 Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Frontend** | React, React Router, Context API, Axios, TailwindCSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose) |
| **Authentication** | JWT (Access + Refresh Tokens) |
| **Storage** | Cloudinary + Multer |
| **Email Service** | Nodemailer, mailtrap (for password reset links) |
| **Payments** | Razorpay (test mode) |
| **Deployment** | Render (Backend) + Netlify (Frontend) |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
#### Backend
```bash
git clone https://github.com/psathul073/MyCart_backend.git
cd server
```

#### Frontend
```bash
git clone https://github.com/psathul073/MyCart_frontend.git
cd client
```

### 2️⃣ Install dependencies
#### Backend
```bash
cd server
npm install
```

#### Frontend
```bash
cd client
npm install
```

### 3️⃣ Create environment variables

#### 📁 `.env` (Backend)
```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
REFRESH_TOKEN_SECRET=your_refresh_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_password

RAZORPAY_KEY_ID=your_test_key_id
RAZORPAY_KEY_SECRET=your_test_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret

CLIENT_URL=http://localhost:5173
```

#### 📁 `.env` (Frontend)
```bash
VITE_API_BASE_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY=your_test_key_id
```

### 4️⃣ Run the app
#### Backend
```bash
npm start
```
#### Frontend
```bash
npm run dev
```

Then open 👉 **http://localhost:5173**

---

## 🧩 Folder Structure

```
myCart/
│
├── client/                  # React Frontend
│   ├── src/
│   │   ├── api/             # Axios setup, interceptors
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Auth, Cart, Wishlist context
│   │   ├── pages/           # Home, Cart, Wishlist, Admin, etc.
│   │   ├── hooks/           # Custom hooks
│   │   ├── utils/           # Helper functions, constants
│   │   └── App.jsx
│   └── ...
│
├── server/                  # Express Backend
│   ├── config/              # DB, Cloudinary, Email, Razorpay setup
│   ├── controllers/         # Business logic (user, product, order, etc.)
│   ├── middleware/          # Auth, role checks, error handling
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── utils/               # Token generation, email templates
│   └── server.js
│
└── README.md
```

---

## 🔐 Authentication Flow

1. User logs in → gets **Access Token** & **Refresh Token**.  
2. Access token expires quickly (e.g., 15 min).  
3. Axios interceptor silently requests a new access token using the refresh token.  
4. Refresh token rotation ensures security (old token invalidated).  
5. Protected routes verify JWT before allowing access.

---

## 📬 Forgot / Reset Password Flow

1. User clicks **Forgot Password**.  
2. Server sends email with a **unique tokenized link**.  
3. User opens link → enters a new password.  
4. Token verified → password securely updated.  
5. Success confirmation returned to client.

---

## 🧑‍💼 Role-Based Routes

| Role | Access Permissions |
|------|---------------------|
| **User** | Home, Cart, Wishlist, Orders, Reviews, Profile |
| **Admin** | Dashboard, Products, Users, Orders, Banners, Categories |

---

## 📊 Admin Panel Highlights

- Real-time sales overview
- Total users, total orders, total revenue
- Category-wise analytics & stock alerts
- CRUD operations for all major entities
- Secure Admin-only routes

---

## 📦 Deployment

1. Deploy backend to [Render](https://render.com/)
2. Deploy frontend to [Netlify](https://www.netlify.com/) or [Vercel](https://vercel.com/)
3. Add all required environment variables
4. Update `CLIENT_URL` and `VITE_API_BASE_URL`

---

## 🧠 Future Enhancements

- Enable live Razorpay production mode
- Payment receipt download (PDF)
- Advanced analytics charts
- Push notifications for order updates
- Multi-language & multi-currency support

---

## 🧾 License
This project is open-source and available under the **MIT License**.

---

## 💖 Author
**Athul P.S**  
🔗 [GitHub](https://github.com/psathul073)  
🔗 [Linkedin](https://www.linkedin.com/in/athul-fullstack)
📧 psathul073@gmail.com  
🚀 Passionate Full-Stack Developer
