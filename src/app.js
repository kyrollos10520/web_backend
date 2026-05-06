import express from "express";
import productRouter from "./routes/Product.route.js";
import BrandRouter from "./routes/Brand.route.js";

const app = express();
app.use(express.json());


app.use('/api/brands', BrandRouter);
app.use('/api/products', productRouter);

// example route: http://localhost:3000/api/products/

export default app;