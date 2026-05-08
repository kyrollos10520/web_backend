import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema(
    {
        productId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'Product',
            required : true,
            index: true  
        } ,

        price : {
            type : Number ,
            required : true
        } , 

        quantity : {
            type  : Number ,
            required : true,
            min: 1, 
            default: 1
        } ,

        taxRate :{
            type  : Number ,
            required : true , 
            default : 0
        }
    }
    , 
    
    { 
        _id: false
    }
);

const cartSchema = new mongoose.Schema(
    {
        userId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : 'User',
            required : true,
            index: true  
        },
        items :  [cartItemSchema]
    }
    , 

    { 
        timestamps: true 
    }
);

 const Cart = mongoose.model('Cart', cartSchema);

export { Cart };