import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import productRouter from "./routes/Product.route.js";
import authRoutes from "./routes/auth.routes.js";
import BrandRouter from "./routes/Brand.route.js";
import userRouter from "./routes/user.route.js";
import cartRouter from "./routes/Cart.route.js";
import cors from "cors";

// Needed for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(cors());

// ← This line serves your uploads folder publicly
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use('/api/products', productRouter);
app.use("/api/auth", authRoutes);
app.use('/api/brands', BrandRouter);
app.use('/api/users', userRouter);
app.use('/api/carts', cartRouter);

export default app;