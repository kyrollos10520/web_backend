import express from "express";
import productRouter from "./routes/Product.route.js";
import authRoutes from "./routes/auth.routes.js";
import BrandRouter from "./routes/Brand.route.js";
import userRouter from "./routes/user.route.js";
import cartRouter from "./routes/Cart.route.js";
import orderRouter from "./routes/Order.routes.js";


const app = express();

app.use(express.json());

app.use('/api/products', productRouter);
app.use("/api/auth", authRoutes);
app.use('/api/brands', BrandRouter);
app.use('/api/users', userRouter);
app.use('/api/carts' , cartRouter)
app.use('/api/orders' , orderRouter)


export default app;  