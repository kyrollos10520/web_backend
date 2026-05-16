import { Product } from "../models/Product.model.js"
import { Order } from "../models/Order.model.js"
import { User } from "../models/user.model.js"

// View product list & Search/Filter by Category
const getProducts = async (req, res) => {
    try {
        const { search, category, sort } = req.query;
        let query = { isActive: true };

        if (search) query.name = { $regex: search, $options: 'i' };
        if (category) query.category = category;

        let products = Product.find(query);
        if (sort) {
            const sortBy = sort.split(',').join(' ');
            products = products.sort(sortBy);
        }

        const result = await products;
        res.status(200).json({ count: result.length, data: result });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const { price, taxRate } = req.body;
        const estimatedTax = price * (taxRate || 0.1);

        const productData = { ...req.body, estimatedTax };

        if (req.file) {
            productData.images = [{ url: `/uploads/${req.file.filename}` }];
        }

        const product = await Product.create(productData);
        res.status(201).json({ data: product });
    } catch (error) {
        res.status(400).json({ message: "Data validation failed", error: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const updateData = { ...req.body };

        if (req.file) {
            updateData.images = [{ url: `/uploads/${req.file.filename}` }];
        }

        const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true
        });

        if (!product)
            return res.status(404).json({ message: "Product not found" });

        if (product.inventory.stockQuantity <= product.inventory.lowStockThreshold) {
            console.log(`ALERT: Product ${product.name} is low on stock!`);
        }

        res.status(200).json({ data: product });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { isActive: false },
            { new: true }
        );

        if (!product)
            return res.status(404).json({ message: "Product not found" });

        res.status(200).json({ message: "Product successfully archived", data: product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getInventoryAlerts = async (req, res) => {
    try {
        const lowStockProducts = await Product.find({
            $expr: { $lte: ["$inventory.stockQuantity", "$inventory.lowStockThreshold"] }
        });
        res.status(200).json(lowStockProducts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({ isActive: true });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
            .populate("reviews.user", "name");

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const searchProducts = async (req, res) => {
    try {
        const { name } = req.query;
        const products = await Product.find({
            isActive: true,
            name: { $regex: name, $options: "i" }
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const filterProducts = async (req, res) => {
    try {
        const { category } = req.query;
        const products = await Product.find({ isActive: true, category });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addReview = async (req, res) => {
    try {
        const userId = req.user.id;
        const { rating, comment } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ message: "Rating must be between 1 and 5" });
        }

        // Check user purchased this product
        const orders = await Order.find({
            userId,
            "items.productId": req.params.id
        });

        if (orders.length === 0) {
            return res.status(403).json({ message: "You must purchase this product before reviewing it" });
        }

        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: "Product not found" });

        // Check if already reviewed
        const alreadyReviewed = product.reviews.find(
            r => r.user.toString() === userId
        );
        if (alreadyReviewed) {
            return res.status(400).json({ message: "You have already reviewed this product" });
        }

        product.reviews.push({ user: userId, rating: Number(rating), comment });

        product.ratings.count = product.reviews.length;
        product.ratings.average =
            product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length;

        await product.save();
        await product.populate("reviews.user", "name");

        res.status(201).json({ message: "Review added successfully", product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getInventoryAlerts,
    getAllProducts,
    getProductById,
    searchProducts,
    filterProducts,
    addReview
};