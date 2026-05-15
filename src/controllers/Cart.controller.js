import { Cart } from '../models/Cart.model.js';
import { Product } from '../models/Product.model.js';
import { User } from '../models/user.model.js';


const addProductToCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        const product = await Product.findById(productId);
        if (!product)
            return res.status(404).json({ message: "Product not found" });

        const curPrice = product.price;
        const curTaxRate = product.taxRate;

        let cart = await Cart.findOne({ userId });

        if (cart) {
            const itemIndex = cart.items.findIndex(p => p.productId.equals(productId));

            if (itemIndex > -1) {
                const newQuantity = cart.items[itemIndex].quantity + quantity;

                if (newQuantity > product.inventory.stockQuantity) {
                    return res.status(400).json({
                        message: `Only ${product.inventory.stockQuantity} items left in stock`
                    });
                }

                cart.items[itemIndex].quantity = newQuantity;
                cart.items[itemIndex].price = curPrice;
                cart.items[itemIndex].taxRate = curTaxRate || 0;
            } else {
                if (quantity > product.inventory.stockQuantity) {
                    return res.status(400).json({
                        message: `Only ${product.inventory.stockQuantity} items left in stock`
                    });
                }

                cart.items.push({
                    productId,
                    price: curPrice,
                    quantity,
                    taxRate: curTaxRate || 0
                });
            }

            await cart.save();
        } else {
            if (quantity > product.inventory.stockQuantity) {
                return res.status(400).json({
                    message: `Only ${product.inventory.stockQuantity} items left in stock`
                });
            }

            cart = await Cart.create({
                userId,
                items: [{
                    productId,
                    price: curPrice,
                    quantity,
                    taxRate: curTaxRate || 0
                }]
            });
        }

        await cart.populate({
            path: "items.productId",
            select: "name description images"
        });

        return res.status(200).json({
            message: "Product added to cart successfully",
            cart
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const viewCartProduct = async (req, res) => {
    try {
        const userId = req.user.id;

        let cart = await Cart.findOne({ userId });

        if (!cart)
            return res.status(404).json({ message: "Cart not found" });

        await cart.populate({
            path: "items.productId",
            select: "name description images price"
        });

        return res.status(200).json({ success: true, cart });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// ==========================
// REMOVE ITEM
// ==========================
const removeProductFromCart = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId } = req.params;

        let cart = await Cart.findOne({ userId });
        if (!cart)
            return res.status(404).json({ message: "Cart not found" });

        const itemIndex = cart.items.findIndex(i =>
            i.productId.equals(productId)
        );

        if (itemIndex === -1)
            return res.status(404).json({ message: "Item not found in cart" });

        cart.items.splice(itemIndex, 1);
        await cart.save();

        await cart.populate({
            path: "items.productId",
            select: "name description images price"
        });

        return res.status(200).json({ success: true, cart });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


const updateProductQuantity = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        const product = await Product.findById(productId);
        if (!product)
            return res.status(404).json({ message: "Product not found" });

        let cart = await Cart.findOne({ userId });
        if (!cart)
            return res.status(404).json({ message: "Cart not found" });

        const itemIndex = cart.items.findIndex(i =>
            i.productId.equals(productId)
        );

        if (itemIndex === -1)
            return res.status(404).json({ message: "Item not found in cart" });

        if (quantity > product.inventory.stockQuantity) {
            return res.status(400).json({
                message: `Only ${product.inventory.stockQuantity} items left`
            });
        }

        cart.items[itemIndex].quantity = quantity;
        cart.items[itemIndex].price = product.price;
        cart.items[itemIndex].taxRate = product.taxRate || 0;

        await cart.save();

        await cart.populate({
            path: "items.productId",
            select: "name description images price"
        });

        return res.status(200).json({ success: true, cart });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};


const getOrderSummary = async (req, res) => {
    try {
        const userId = req.user.id;

        const cart = await Cart.findOne({ userId });

        if (!cart || cart.items.length === 0) {
            return res.status(404).json({
                message: "Cart is empty"
            });
        }

        let subtotal = 0;
        let taxTotal = 0;

        for (const item of cart.items) {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            taxTotal += itemTotal * (item.taxRate || 0);
        }

        const shipping = subtotal > 1000 ? 0 : 50;
        const totalPrice = subtotal + taxTotal + shipping;

        return res.status(200).json({
            subtotal,
            taxTotal,
            shipping,
            totalPrice
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

export {
    addProductToCart,
    viewCartProduct,
    removeProductFromCart,
    updateProductQuantity,
    getOrderSummary
};