import { Order } from '../models/Order.model.js';
import { Cart } from '../models/Cart.model.js';
import { Product } from '../models/Product.model.js';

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
// ✔ View order history
const getUserOrders = async (req, res) => {

    const userId = req.user.id;

    const orders = await Order.find({ userId });

    res.json(orders);
};


// ✔ Track order status
const trackOrderStatus = async (req, res) => {

    const order = await Order.findById(req.params.id);

    if (!order) {

        return res.status(404).json({
            message: "Order not found"
        });
    }

    res.json({

        orderStatus: order.orderStatus
    });
};

export {
    Checkout,
    getUserOrders,
    trackOrderStatus
};