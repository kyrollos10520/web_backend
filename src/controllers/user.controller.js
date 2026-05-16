import { User } from "../models/user.model.js";

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");
        if (!user) return res.status(404).json({ message: "User not found" });
        return res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Invalid User ID format" });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        return res.status(200).json({ count: users.length, data: users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const updateData = {};

        // Allow name update
        if (req.body.name) updateData.name = req.body.name;

        // Allow profile picture upload
        if (req.file) {
            updateData.profilePicture = { url: `/uploads/${req.file.filename}` };
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).select("-password");

        if (!user) return res.status(404).json({ message: "User not found" });

        return res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getAllUsers, getUserById, updateUser };