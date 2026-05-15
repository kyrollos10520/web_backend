import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
{
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
     },

    items: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Product',
                required: true
            },

            name: {
                type: String,
                required: true
            },

            price: {
                type: Number,
                required: true
            },

            quantity: {
                type: Number,
                required: true,
                min: 1
            },

            image: {
                type: String
            }
        }
    ],

    shippingAddress: {

        firstName: {
            type: String,
            required: true
        },

        lastName: {
            type: String,
            required: true
        },

        street: {
            type: String,
            required: true
        },

        city: {
            type: String,
            required: true
        },

        state: {
            type: String,
            required: true
        },

        zipCode: {
            type: String
        }
    },

    paymentInfo: {

        method: {
            type: String,
            enum: ['Credit Card', 'PayPal'],
            required: true
        },

        paymentStatus: {
            type: String,
            enum: ['Pending', 'Paid'],
            default: 'Paid'
        }

    },

    totals: {

        subtotal: {
            type: Number,
            required: true
        },

        tax: {
            type: Number,
            required: true
        },

        shipping: {
            type: Number,
            default: 0
        },

        totalPrice: {
            type: Number,
            required: true
        }
    },

    orderStatus: {

        type: String,

        enum: [
            'Processing',
            'Shipped',
            'Delivered',
            'Cancelled'
        ],

        default: 'Processing'
    },

    paidAt: Date,

    deliveredAt: Date

},
{
    timestamps: true
}
);

const Order = mongoose.model('Order', orderSchema);

export { Order };