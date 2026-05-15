import { Order } from "../models/Order.model.js";
import { Cart } from "../models/Cart.model.js";
import { Product } from "../models/Product.model.js";
import { Notification } from "../models/Notification.model.js";
import { ORDER_STATUSES, canTransitionOrderStatus } from "../utils/orderStatus.js";

const createOrderStatusNotification = async (order, previousStatus, newStatus) => {
const message ="Your order status changed from " +previousStatus +" to " +newStatus;
    await Notification.create({
        userId: order.userId,
        orderId: order._id,
        message,
        previousStatus,
        newStatus
    });
};

const Checkout = async (req, res) => {

    try {

        const { shippingAddress, paymentInfo } = req.body;

        const userId = req.user.id;

        const cart = await Cart.findOne({ userId });

        if (!cart || cart.items.length === 0) {

            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        let subtotal = 0;
        let taxPrice = 0;

        const orderItems = [];

        for (const item of cart.items) {

            const product = await Product.findById(item.productId);

            if (!product) {

                return res.status(404).json({
                    message: "Product not found"
                });
            }

            if (product.inventory.stockQuantity < item.quantity) {

                return res.status(400).json({
                    message:
                        `Only ${product.inventory.stockQuantity} left in stock`
                });
            }

            product.inventory.stockQuantity -= item.quantity;

            await product.save();

            orderItems.push({

                productId: product._id,

                name: product.name,

                image: product.images[0]?.url || "",

                price: product.price,

                quantity: item.quantity
            });

            subtotal += product.price * item.quantity;

            taxPrice +=
                product.price *
                item.quantity *
                product.taxRate;
        }

        const shippingPrice = subtotal > 1000 ? 0 : 50;

        const totalPrice =
            subtotal +
            taxPrice +
            shippingPrice;

        const newOrder = new Order({

            userId,

            items: orderItems,

            shippingAddress,

            paymentInfo: {

                method: paymentInfo.method,

                paymentStatus: "Paid"
            },

            totals: {

                subtotal,

                tax: taxPrice,

                shipping: shippingPrice,

                totalPrice
            },

            paidAt: new Date()
        });

        const savedOrder = await newOrder.save();

        await Cart.findOneAndUpdate(
            { userId },
            { items: [] }
        );

        return res.status(201).json({

            message: "Order created successfully",

            order: savedOrder
        });

    } catch (error) {

        return res.status(500).json({

            message: error.message
        });
    }
};


const getAllOrders = async (req, res) => {
    try {
        const { status, userId } = req.query;
        const query = {};

        if (status) {
            query.orderStatus = status;
        }

        if (userId) {
            query.userId = userId;
        }

        const orders = await Order.find(query)
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: orders.length,
            data: orders
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};



const updateOrderStatus = async (req, res) => {
    try {
        const { orderStatus } = req.body;

        if (!orderStatus) {
            return res.status(400).json({ message: "orderStatus is required" });
        }

        if (!ORDER_STATUSES.includes(orderStatus)) {
            return res.status(400).json({
                message: `Invalid orderStatus. Allowed values: ${ORDER_STATUSES.join(", ")}`
            });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        const previousStatus = order.orderStatus;

        if (!canTransitionOrderStatus(previousStatus, orderStatus)) {
            return res.status(400).json({
                message: `Invalid status transition from ${previousStatus} to ${orderStatus}`,
                allowedFlow: "Processing → Shipped → Delivered"
            });
        }

        order.orderStatus = orderStatus;

        if (orderStatus === "Delivered") {
            order.deliveredAt = new Date();
        }

        await order.save();
        await createOrderStatusNotification(order, previousStatus, orderStatus);

        return res.status(200).json({
            message: "Order status updated successfully",
            order
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getMyNotifications = async (req, res) => {
    try {
        const { unreadOnly } = req.query;
        const query = { userId: req.user.id };

        if (unreadOnly === "true") {
            query.isRead = false;
        }

        const notifications = await Notification.find(query)
            .populate("orderId", "orderStatus totals.totalPrice")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            count: notifications.length,
            data: notifications
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const markNotificationRead = async (req, res) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            { isRead: true },
            { new: true }
        );

        if (!notification) {
            return res.status(404).json({ message: "Notification not found" });
        }

        return res.status(200).json(notification);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export {
    Checkout,
    getAllOrders,
    updateOrderStatus,
    getMyNotifications,
    markNotificationRead
};
