import { Category } from "../models/Category.model.js";
import { Product } from "../models/Product.model.js";

const createCategory = async (req, res) => {
    try {
        const { name, description, createdBy } = req.body;

        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(400).json({ message: "Category name already exists" });
        }

        const category = await Category.create({
            name,
            description,
            createdBy
        });

        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({ message: "Validation failed", error: error.message });
    }
};

const getCategories = async (req, res) => {
    try {
        const { search, activeOnly } = req.query;
        let query = {};

        if (search) {
            query.name = { $regex: search, $options: "i" };
        }

        if (activeOnly === "true") {
            query.isActive = true;
        }

        const categories = await Category.find(query).populate("createdBy", "name email");
        res.status(200).json({ count: categories.length, data: categories });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.status(200).json(category);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(404).json({ message: "Category not found" });
        }

        const productsWithCategory = await Product.findOne({ category: category.name });
        if (productsWithCategory) {
            return res.status(400).json({
                message:
                    "Cannot delete category. Products are still linked to it. Please update products first."
            });
        }

        await Category.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { createCategory, getCategories, updateCategory, deleteCategory };
