# Agrocraft Backend

A robust backend API for **Agrocraft** - an agricultural e-commerce platform that connects farmers with seeds, farming equipment, and consumer products.

## 🌾 Features

- **User Management** - Authentication and authorization with JWT
- **Seed Products** - Browse and manage seed products for farmers
- **Consumer Products** - Agricultural products for consumers
- **Lend Machines** - Farming equipment lending/rental system
- **Order Management** - Complete order processing system
- **Supplier Management** - Supplier registration and product management
- **Image Upload** - Product image upload functionality
- **PayPal Integration** - Secure payment processing

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Payment:** PayPal Integration
- **File Upload:** Multer

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js              # Database configuration
├── controllers/
│   ├── consumerProductController.js
│   ├── orderController.js
│   ├── productLendMachineController.js
│   ├── productSeedController.js
│   ├── supplierController.js
│   └── userController.js
├── data/
│   ├── consumer.js
│   ├── lendMachines.js
│   ├── seeds.js
│   └── users.js
├── middleware/
│   ├── authMiddleware.js   # JWT authentication
│   └── errorMiddleware.js  # Error handling
├── models/
│   ├── consumerProductModel.js
│   ├── orderSeedModel.js
│   ├── productLendMachineModel.js
│   ├── productSeedModel.js
│   ├── supplierModel.js
│   └── userModel.js
├── routes/
│   ├── consumerProductRoutes.js
│   ├── orderRoutes.js
│   ├── productLendMachineRoutes.js
│   ├── productRoutes.js
│   ├── supplierRoutes.js
│   ├── uploadRoutes.js
│   └── userRoutes.js
├── uploads/                # Uploaded product images
├── utils/
│   └── genarateToken.js    # JWT token generation
├── .env                    # Environment variables
├── seeder.js               # Database seeding
└── server.js               # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Barath-Madhavan/Agrocraft-Backend.git
   cd Agrocraft-Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory with the following variables:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/agrocraft
   JWT_SECRET=your_jwt_secret_key
   PAYPAL_CLIENT_ID=your_paypal_client_id
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system.

5. **Seed the database (optional)**
   ```bash
   npm run data:import
   ```

6. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api` | Get all seed products |
| POST | `/api` | Create new seed product |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | User registration/login |
| GET | `/api/users/profile` | Get user profile |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | Get orders |
| POST | `/api/orders` | Create new order |

### Supplier
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/supplier` | Get suppliers |
| POST | `/api/supplier` | Register supplier |

### Consumer Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/consumer` | Get consumer products |

### Lend Machines
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/lendMachines` | Get all lending machines |
| GET | `/lendMachines/:id` | Get machine by ID |
| POST | `/lendMachines` | Create lending machine |
| PUT | `/lendMachines/:id` | Update machine |
| DELETE | `/lendMachines/:id` | Delete machine |

### Upload
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload product image |

### Payment
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/config/paypal` | Get PayPal client ID |

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_token>
```

## 📦 Environment Variables

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | Environment (development/production) |
| `PORT` | Server port (default: 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `PAYPAL_CLIENT_ID` | PayPal API client ID |


## 👥 Contributors

- [Barath Madhavan](https://github.com/Barath-Madhavan)

---