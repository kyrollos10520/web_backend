import { Brand } from "../models/Brand.model.js";
import { Product } from "../models/Product.model.js";



const createBrand = async (req, res) => {
    try {
        const { name, description, createdBy } = req.body;
        
        
        const existingBrand = await Brand.findOne({ name });
        if (existingBrand) {
            return res.status(400).json({ message: "Brand name already exists" });
        }

        const brand = await Brand.create({
            name,
            description,
            createdBy // Assigned to Admin
        });

        res.status(201).json(brand);
    } catch (error) {
        res.status(400).json({ message: "Validation failed", error: error.message });
    }
};

// Get all brands with optional filtering
const getBrands = async (req, res) => {
    try {
        const { search, activeOnly } = req.query;
        let query = {};

        if (search) 
        {
            query.name = { $regex: search, $options: 'i' };
        }

        if (activeOnly === 'true') 
        {
            query.isActive = true;
        }

        const brands = await Brand.find(query).populate('createdBy', 'name email');
        res.status(200).json({ count: brands.length, data: brands });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const updateBrand = async (req, res) => {
    try {
        const brand = await Brand.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!brand) 
            return res.status(404).json({ message: "Brand not found" });

        res.status(200).json(brand);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// Delete Brand (with dependency check)
const deleteBrand = async (req, res) => {
    try {
        
        const brand = await Brand.findById(req.params.id);
        if (!brand) 
            return res.status(404).json({ message: "Brand not found" });

        const productsWithBrand = await Product.findOne({ brand: brand.name });
        if (productsWithBrand) 
        {
            return res.status(400).json({ 
                message: "Cannot delete brand. Products are still linked to it. Please update products first." 
            });
        }

        await Brand.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Brand deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export {
    createBrand,
    getBrands,
    updateBrand,
    deleteBrand
};