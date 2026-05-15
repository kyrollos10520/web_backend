import { Product } from "../models/Product.model.js";
import { User } from "../models/user.model.js";
import { Order } from "../models/Order.model.js";

export const getDashboardStats = async (req, res) => {
    try {
        
        const totalProducts = await Product.countDocuments();
        const totalUsers = await User.countDocuments();
        
        
        const lowStockProducts = await Product.countDocuments({
            $expr: { $lte: ["$inventory.stockQuantity", "$inventory.lowStockThreshold"] }
        });

        
        const orderStats = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totals.totalPrice" },
                    totalOrders: { $count: {} }
                }
            }
        ]);

        
        const latestOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('userId', 'name email');

        res.status(200).json({
            success: true,
            summary: {
                totalSales: orderStats[0]?.totalRevenue || 0,
                totalOrders: orderStats[0]?.totalOrders || 0,
                totalUsers,
                totalProducts,
                lowStockAlerts: lowStockProducts
            },
            latestOrders
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};