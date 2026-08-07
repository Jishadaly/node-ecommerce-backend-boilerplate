# 🚀 Node.js Express E-Commerce Backend Boilerplate

A modern, production-ready backend boilerplate built with **Express.js**, **MongoDB (Mongoose)**, **JWT Authentication** (Access & Refresh Tokens), **OTP Verification**, **Zod Request Validation**, and **Role-Based Access Control (RBAC)**.

Designed around **Clean Layered Architecture** (*Route → Controller → Service → Repository → Model*) to keep code modular, readable, and scalable for developers.

---

## 🛠️ Quick Start & Installation

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to create your local `.env` configuration file:
```bash
cp .env.example .env
```

Review `.env` and set your preferred configurations:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_db
JWT_ACCESS_SECRET=your_super_access_secret_123
JWT_REFRESH_SECRET=your_super_refresh_secret_456
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
```

### 3. Run the Development Server
```bash
npm run dev
```

---

## 🧭 Architecture & Request Data Flow

Every incoming HTTP request flows sequentially through distinct architectural layers:

```text
HTTP Request
    │
    ▼
[ Security & Logger ] ── (Helmet, CORS, Rate Limiter, Morgan)
    │
    ▼
[ Route & Guard ] ────── (Authentication, RBAC, Zod Validation)
    │
    ▼
[ Controller ] ───────── (Extracts params, invokes Service, calls sendSuccess)
    │
    ▼
[ Service ] ──────────── (Encapsulates core business logic)
    │
    ▼
[ Repository ] ───────── (Database operations & Mongoose Transactions)
    │
    ▼
[ Model ] ────────────── (Mongoose Schemas & MongoDB database)
```

| Layer | Responsibility | Example File |
| :--- | :--- | :--- |
| **Route** | Defines endpoints, attaches guards & validation schemas | `adminProductRoutes.js` |
| **Controller** | Handles HTTP requests, forwards parameters, sends standardized responses | `productController.js` |
| **Service** | Contains core business logic (discounts, validation rules) | `productService.js` |
| **Repository** | Handles database queries, aggregations, and transactions | `productRepository.js` |
| **Model** | Defines Mongoose schemas and database structure | `productModel.js` |

---

## 📝 Files to Update When Cloning This Boilerplate

When adopting this boilerplate for a new project, configure these core files first:

1. **`.env`**: Update server port, database connection string (`MONGO_URI`), and secret keys.
2. **`package.json`**: Update `name`, `description`, `author`, and `version`.
3. **`src/config/env.js`**: Add any new environment variables required by your app.
4. **`src/frameworks/routes/index.js`**: Mount new feature sub-routers.

---

## ➕ How to Add a New Feature (Step-by-Step Flow)

Follow this standard flow when building a new module (e.g., **Category**):

### Step 1: Create Model
`src/modules/category/models/categoryModel.js`
```javascript
import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  { name: { type: String, required: true, unique: true } },
  { timestamps: true }
);

export const Category = mongoose.model('Category', categorySchema);
```

### Step 2: Create Repository
`src/modules/category/repository/categoryRepository.js`
```javascript
import { Category } from '../models/categoryModel.js';

export class CategoryRepository {
  async createCategory(data) { return await Category.create(data); }
  async findAll() { return await Category.find(); }
}
```

### Step 3: Create Service
`src/modules/category/service/categoryService.js`
```javascript
import { CategoryRepository } from '../repository/categoryRepository.js';

const categoryRepository = new CategoryRepository();

export class CategoryService {
  async create(data) { return await categoryRepository.createCategory(data); }
  async getAll() { return await categoryRepository.findAll(); }
}
```

### Step 4: Create Controller
`src/modules/category/controllers/categoryController.js`
```javascript
import { CategoryService } from '../service/categoryService.js';
import { sendSuccess } from '../../../utils/apiResponse.js';
import HttpStatusCode from '../../../config/httpStatusCode.js';

const categoryService = new CategoryService();

export const createCategory = async (req, res, next) => {
  try {
    const category = await categoryService.create(req.body);
    sendSuccess(res, 'Category created successfully', { category }, HttpStatusCode.CREATED);
  } catch (error) { next(error); }
};
```

### Step 5: Add Input Validation
`src/modules/category/validators/categoryValidator.js`
```javascript
import { z } from 'zod';

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Category name must be at least 2 characters')
  })
});
```

### Step 6: Create Routes
`src/modules/category/routes/categoryRoutes.js`
```javascript
import express from 'express';
import { createCategory } from '../controllers/categoryController.js';
import { validate } from '../../../frameworks/middlewares/validateMiddleware.js';
import { createCategorySchema } from '../validators/categoryValidator.js';

const router = express.Router();

router.post('/', validate(createCategorySchema), createCategory);

export default router;
```

### Step 7: Mount Router
Inside `src/frameworks/routes/admin.routes.js`:
```javascript
import categoryRouter from '../../modules/category/routes/categoryRoutes.js';

adminRouter.use('/categories', categoryRouter);
```

---

## 📮 Postman Collection Structure & Setup

The boilerplate includes pre-configured Postman collection and environment files inside the `./postman/` directory.

### Postman Directory Layout
```text
backend/postman/
├── boiler-backend.postman_collection.json   # Pre-configured collection & test scripts
└── boiler-backend.postman_environment.json  # Environment variables (baseUrl, tokens, IDs)
```

### Collection Folder Structure & Endpoints

```text
Boiler Backend API
├── 📁 Auth
│   ├── 🔑 POST  /auth/register       (Registers user & triggers 6-digit OTP log)
│   ├── 🔑 POST  /auth/verify-otp     (Verifies OTP, auto-saves accessToken & refreshToken)
│   ├── 🔑 POST  /auth/login          (Authenticates user, auto-saves accessToken & refreshToken)
│   └── 🔑 POST  /auth/refresh-token  (Issues new accessToken using refreshToken)
│
├── 📁 Products (Public)
│   ├── 🛒 GET   /products            (List products with search, pagination, category & price filters)
│   └── 🛒 GET   /products/:id        (Fetch single product details by ID)
│
└── 📁 Products (Admin) [Requires Bearer {{accessToken}} + Admin Role]
    ├── ⚙️ POST   /admin/products              (Create product & auto-saves {{productId}})
    ├── ⚙️ POST   /admin/products/:id/variants (Create product variant under specific product)
    ├── ⚙️ PUT    /admin/products/:id          (Update product fields)
    └── ⚙️ DELETE /admin/products/:id          (Delete product)
```

### Importing and Using in Postman

1. Open Postman and click **Import** (top left).
2. Select both files from the `backend/postman/` folder:
   * `boiler-backend.postman_collection.json`
   * `boiler-backend.postman_environment.json`
3. Set your active environment to **Boiler Backend Env** in the top-right environment selector.
4. Execute **Register** → view terminal for OTP → execute **Verify OTP**. The response script automatically stores your `accessToken` in Postman environment variables for all subsequent admin requests.
