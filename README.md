# GreenDoodle - Eco-Friendly E-commerce Platform

A modern React application with Node.js backend and MongoDB database for sustainable product shopping.

## Features

- User authentication (register/login/guest)
- Product catalog with eco-friendly items
- Shopping cart functionality
- Responsive design with Tailwind CSS
- JWT-based authentication
- MongoDB database integration

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Shadcn/ui
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens)

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation)
- npm or yarn

## Setup Instructions

### 1. Install MongoDB

Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)

Start MongoDB service (default port 27017)

### 2. Clone and Install Dependencies

```bash
git clone <YOUR_GIT_URL>
cd greendoodle-figma-design

# Install frontend dependencies
npm install

# Install backend dependencies
npm run backend:install
```

### 3. Environment Configuration

Update `backend/.env` with your MongoDB connection:

```env
MONGO_URI=mongodb://localhost:27017/greendoodle
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

### 4. Start the Application

#### Option 1: Run Frontend and Backend Separately

```bash
# Terminal 1: Start backend
npm run backend

# Terminal 2: Start frontend
npm run dev
```

#### Option 2: Run Both Together

```bash
npm run dev:full
```

### 5. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/guest` - Create guest session
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update/:productId` - Update item quantity
- `DELETE /api/cart/remove/:productId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

## Database Models

### User
- name, email, mobile, isGuest

### Product
- name, category, price, image, rating, description, etc.

### Cart
- user (reference), items (array of product + quantity)

## Development

### Available Scripts

- `npm run dev` - Start frontend development server
- `npm run build` - Build for production
- `npm run backend` - Start backend development server
- `npm run dev:full` - Start both frontend and backend
- `npm run lint` - Run ESLint

## Project Structure

```
greendoodle-figma-design/
├── src/
│   ├── components/     # React components
│   ├── pages/         # Page components
│   ├── lib/           # Utilities and API client
│   └── data/          # Static data
├── backend/
│   ├── src/
│   │   ├── models/    # MongoDB models
│   │   ├── routes/    # API routes
│   │   ├── middleware/# Auth middleware
│   │   └── server.js  # Main server file
│   └── .env           # Environment variables
└── package.json
```
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/6292e0f3-30e8-4bd9-ba47-4ca644545c66) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
