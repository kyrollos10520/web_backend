import express from "express";
import productRouter from "./routes/Product.route.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();
app.use(express.json());

app.use('/api/products', productRouter);
app.use("/api/auth", authRoutes);

export default app;  