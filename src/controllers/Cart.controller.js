import { Cart } from '../models/Cart.model.js';
import { Product } from '../models/Product.model.js';
import { User } from '../models/user.model.js';

const addProductToCart = async (req , res) =>{
    
    try 
    {
        
        const { userId ,productId , quantity} = req.body;

        // Validation
        if (!quantity || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        // User exists 
        const user = await User.findById(userId)
        if(!user) 
            return res.status(404).json({ message: "User not found" });

        // Product exists
        const product = await Product.findById(productId);
        if(!product)
            return res.status(404).json({ message: "Product not found" });


        const curPrice = product.price;
        const curTaxRate = product.taxRate;

       
        // Get user cart 
        let cart = await Cart.findOne({ userId }); 

        // IF cart exists 
        if(cart) 
        {
            
            const itemIndex = cart.items.findIndex(p => p.productId.equals(productId)); 

            // Product already exists in cart
            if(itemIndex >-1)
            {
                const newQuantity = cart.items[itemIndex].quantity + quantity; 

                // Check stock
                if (newQuantity > product.inventory.stockQuantity) {

                    return res.status(400).json({
                        message:
                            `Sorry, only ${product.inventory.stockQuantity} items left in stock`
                    });
                }

                // Update item 
                cart.items[itemIndex].quantity =newQuantity; 
                cart.items[itemIndex].price = curPrice; 
                cart.items[itemIndex].taxRate = curTaxRate||0;
            }
            // Product not exists in cart 
            else 
            {
                // Check stock
                if (quantity > product.inventory.stockQuantity) {

                    return res.status(400).json({
                        message:
                            `Sorry, only ${product.inventory.stockQuantity} items left in stock`
                    });
                }

                // Add item to cart
                cart.items.push({ productId , price : curPrice   , quantity , taxRate : curTaxRate });
            }

            await cart.save();
        }
        else
        {
            // Check stock

            if (quantity > product.inventory.stockQuantity) {

                return res.status(400).json({
                    message:
                        `Sorry, only ${product.inventory.stockQuantity} items left in stock`
                });
            }

           // Create cart

            cart = await Cart.create({
                userId,
                items: [{ productId, price : curPrice   , quantity , taxRate : curTaxRate }]
            });
        }
    
        // Join 
        await cart.populate({
                path: "items.productId",
                select: "name description images" 
        });
       return  res.status(200).json({ message: "Product added to cart successfully", cart });
    } 
    catch (error) 
    {
        return res.status(500).json({ message: error.message });
    }
}

const viewCartProduct = async (req , res)=>{
    try {

        const { userId } = req.params;

        const user = await User.findById(userId)
        if(!user) 
            return res.status(404).json({ message: "User not found" });

        let cart = await Cart.findOne({ userId });
    
        if (!cart) 
            return res.status(404).json({ message: "Cart not found for this user" });
            

        await cart.populate({
                path: "items.productId",
                select: "name description images" 
        });

        return res.status(200).json({
            success: true,
            cart 
        });

    } 
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
    
}

const removeProductFromCart = async (req , res)=>{

    try {

        const { userId , productId } = req.params;

        const user = await User.findById(userId)
        if(!user) 
            return res.status(404).json({ message: "User not found" });

        let cart = await Cart.findOne({ userId });
        if (!cart) 
            return res.status(404).json({ message: "Cart not found for this user" });


        const itemIndex = cart.items.findIndex(i => i.productId.equals(productId)); 

        if(itemIndex==-1)
            return res.status(404).json({ message: "Item not found in cart" });

        cart.items.splice(itemIndex,1);
        await cart.save();

        await cart.populate({
                path: "items.productId",
                select: "name description images" 
        });

        return res.status(200).json({
            success: true,
            cart 
        });
        
    } 
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const  updateProductQuantity= async (req , res)=>{

    try {

        const { userId , productId , quantity } = req.body;

         if (!quantity || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
          }

        const user = await User.findById(userId)
        if(!user) 
            return res.status(404).json({ message: "User not found" });
        
        const product = await Product.findById(productId);

        if (!product)
            return res.status(404).json({
                message: "Product not found"
            });
        

        let cart = await Cart.findOne({ userId });
        if (!cart) 
            return res.status(404).json({ message: "Cart not found for this user" });


        
        const itemIndex = cart.items.findIndex(i => i.productId.equals(productId)); 

        if(itemIndex==-1)
            return res.status(404).json({ message: "Item not found in cart" });


        // Check stock
        if (quantity > product.inventory.stockQuantity) {

            return res.status(400).json({
                message:
                    `Sorry, only ${product.inventory.stockQuantity} items left in stock`
            });
        }
        const curPrice = product.price;
        const curTaxRate = product.taxRate || 0;
        // Update item 
        cart.items[itemIndex].quantity =quantity; 
        cart.items[itemIndex].price = curPrice; 
        cart.items[itemIndex].taxRate = curTaxRate;

        await cart.save();

        await cart.populate({
                path: "items.productId",
                select: "name description images" 
        });

        return res.status(200).json({
            success: true,
            cart 
        });
        
    } 
    catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
const getOrderSummary = async (req , res)=>{
     try {
    const { userId } = req.params;
    const user = await User.findById(userId)
    if(!user) 
        return res.status(404).json({ message: "User not found" });

    const cart = await Cart.findOne({ userId });

    if (!cart || cart.items.length === 0) {

            return res.status(404).json({
                message: "Cart is empty"
            });
    }
    
    let subtotal = 0;
    let taxTotal = 0;

    for (let i = 0; i < cart.items.length; i++) {

        const itemTotal = cart.items[i].price * cart.items[i].quantity;

        subtotal += itemTotal;
        taxTotal += itemTotal * (cart.items[i].taxRate || 0);
    }

    let totalPrice = subtotal + taxTotal;

    return res.status(200).json({subtotal , taxTotal , totalPrice})
    }
    catch (error) {
        return res.status(500).json({ message: error.message });
    }


}
export {
   addProductToCart,
   viewCartProduct,
   removeProductFromCart,
   updateProductQuantity,
   getOrderSummary
};