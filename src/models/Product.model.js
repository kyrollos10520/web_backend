import mongoose, { Schema } from "mongoose";

const productSchema = mongoose.Schema(
    {
        name: {
            type: String,
            trim: true,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        category: { 
            type: String, 
            required: true,
            index: true
        },
        price: {
            type: Number,
            required: true
        },
        taxRate: { 
            type: Number, 
            default: 0.10
        },
        brand: {
            type: String,
            required: true
        },
        inventory: {
            stockQuantity: { 
                type: Number, 
                required: true, 
                default: 0 
            },
            lowStockThreshold: { 
                type: Number,
                default: 10
            } 
        },
        images: [
            { 
                url: String, 
                public_id: String
            }
        ],
        ratings: {
            average: { 
                type: Number,
                default: 0 
            },
            count: { 
                type: Number,
                default: 0 
            }
        },
        reviews: [
            {
                user: { 
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'user' 
                },
                rating: { 
                    type: Number,
                    required: true 
                },
                comment: { type: String },
                createdAt: { 
                    type: Date,
                    default: Date.now 
                }
            }
        ],
        isActive: { 
            type: Boolean,
            default: true
        }
    },
    { 
        timestamps: true 
    }
);

productSchema.index({ name: 'text', description: 'text' });
export const Product = mongoose.model('Product', productSchema);