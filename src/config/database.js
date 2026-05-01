import mongoose from "mongoose";


const connectDB = async () => {

    try 
    {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
    } catch (error) 
    {
        console.log("MongoDB connection faild", error);
        console.log(error.message)
        process.exit(1);
    }
}


export default connectDB;