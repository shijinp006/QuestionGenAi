import Broadcast from "../model/BroadCastSchema.js";
import User from "../../User/model/User.model.js";

// Create a new broadcast
export const createBroadcast = async (req, res) => {
    try {
        const adminId = req.user.userId; // From auth middleware
        const { subject, message, broadcastType, selectedUsers } = req.body;
        console.log(req.body, "body");

        // Validation
        if (!subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Subject and message are required",
            });
        }

        // Create Broadcast document
        const newBroadcast = new Broadcast({
            subject,
            message,
            broadcastType: broadcastType || "all",
            createdBy: adminId, // store admin who created it
        });

        const savedBroadcast = await newBroadcast.save();

        // Add broadcastId to users
        if (broadcastType === "specific" && selectedUsers?.length > 0) {
            // Only selected users
            await User.updateMany(
                { _id: { $in: selectedUsers } },
                { $addToSet: { broadcastIds: savedBroadcast._id } }
            );
        } else if (broadcastType === "all") {
            // Add to all users
            await User.updateMany(
                {},
                { $addToSet: { broadcastIds: savedBroadcast._id } }
            );
        }

        res.status(201).json({
            success: true,
            message: "Broadcast created successfully",
            data: savedBroadcast,
        });
    } catch (error) {
        console.error("Create Broadcast Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};



export const getUserBroadcasts = async (req, res) => {
    try {
        const userId = req.user.userId; // from auth middleware
        const role = req.user.role; // assuming role is in JWT/auth middleware



        // If admin, return all broadcasts
        if (role === "admin") {
            const broadcasts = await Broadcast.find().sort({ createdAt: -1 });
            return res.status(200).json({
                success: true,
                count: broadcasts.length,
                data: broadcasts,
            });
        }

        // Normal user: fetch only relevant broadcasts
        const user = await User.findById(userId).select("broadcastIds");
        console.log(user, "use");

        if (!user || !user.broadcastIds || user.broadcastIds.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No broadcasts found for this user",
            });
        }

        const broadcasts = await Broadcast.find({
            $or: [
                { broadcastType: "all" },
                { _id: { $in: user.broadcastIds } },
            ],
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: broadcasts.length,
            data: broadcasts,
        });
    } catch (error) {
        console.error("Get User Broadcasts Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch broadcasts",
            error: error.message,
        });
    }
};

export const removeUserBroadcast = async (req, res) => {
    try {
        const userId = req.user.userId; // From auth middleware
        const broadcastId = req.params.id;


        if (!broadcastId) {
            return res.status(400).json({
                success: false,
                message: "Broadcast ID is required",
            });
        }

        // Remove the broadcast ID from this user's broadcastIds array
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { $pull: { broadcastIds: broadcastId } },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Broadcast removed for this user",
            data: updatedUser.broadcastIds,
        });
    } catch (error) {
        console.error("Remove User Broadcast Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to remove broadcast for user",
            error: error.message,
        });
    }
};