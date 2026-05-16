import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";

// ← Force all models to register on startup
import { User } from "./models/user.model.js";
import { Product } from "./models/Product.model.js";
import { Order } from "./models/Order.model.js";
import { Cart } from "./models/Cart.model.js";

import productRouter from "./routes/Product.route.js";
import authRoutes from "./routes/auth.routes.js";
import BrandRouter from "./routes/Brand.route.js";
import userRouter from "./routes/user.route.js";
import cartRouter from "./routes/Cart.route.js";
import orderRouter from "./routes/Order.routes.js";
import category from "./routes/Category.route.js";
import dashboardRouter from "./routes/Dashboard.route.js";

import { setupSwagger } from "./config/swagger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();


setupSwagger(app);


app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));


app.use('/api/products', productRouter);
app.use("/api/auth", authRoutes);
app.use('/api/brands', BrandRouter);
app.use('/api/users', userRouter);
app.use('/api/carts', cartRouter);
app.use('/api/orders', orderRouter);
app.use('/api/categories', category);
app.use('/api/dashboard', dashboardRouter);

export default app;