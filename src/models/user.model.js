import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true  
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
   
    profilePicture: {
        url: String,
        public_id: String
    } ,

    userRole : {
        type : String , 
        required: true ,
        default : "user" ,
        enum: ["user", "admin"]
    }
},
{ 
    timestamps: true 
}
);


userSchema.pre("save", async function(next) {  
    if (!this.isModified("password")) return;
    
    this.password = await bcrypt.hash(this.password, 10);
});
userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};
export const User = mongoose.model("User", userSchema);