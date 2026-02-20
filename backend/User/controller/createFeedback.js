import Feedback from "../model/FeedBackSchema.js";

export const createFeedback = async (req, res) => {
    try {
        // 🔑 Get student info from auth middleware
        const { userId, name, email } = req.user;
        console.log(req.user, "use");


        const { category, message, rating } = req.body;
        console.log(req.body, "body");

        // ⚠️ Validate message and rating
        if (!message || message.trim().length < 5) {
            return res.status(400).json({
                success: false,
                message: "Message is required and must be at least 5 characters",
            });
        }

        if (rating && (rating < 1 || rating > 5)) {
            return res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5",
            });
        }

        // 📝 Create new feedback
        const newFeedback = new Feedback({
            studentId: userId,
            name: name || "Anonymous",
            email: email || "noemail@example.com",
            category: category || "General",
            message: message.trim(),
            rating: rating || 0,
        });

        const savedFeedback = await newFeedback.save();

        res.status(201).json({
            success: true,
            message: "Feedback submitted successfully",
            data: savedFeedback,
        });
    } catch (error) {
        console.error("Feedback Error:", error);
        res.status(500).json({ success: false, error: error.message });
    }
};

export const getAllFeedbacks = async (req, res) => {
    try {
        // const { studentId } = req.query;

        // // If studentId is provided, filter; else get all feedbacks


        const feedbacks = await Feedback.find().sort({ createdAt: -1 }); // newest first

        res.status(200).json({
            success: true,
            count: feedbacks.length,
            data: feedbacks,
        });
    } catch (error) {
        console.error("Get Feedbacks Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch feedbacks",
            error: error.message,
        });
    }
};

export const deleteFeedback = async (req, res) => {
    try {


        const feedbackId = req.params.id    

        // Find feedback
        const feedback = await Feedback.findById(feedbackId);
        console.log(feedback, "ffd");

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: "Feedback not found",
            });
        }



        await feedback.deleteOne();

        res.status(200).json({
            success: true,
            message: "Feedback deleted successfully",
            data: { id: feedbackId },
        });
    } catch (error) {
        console.error("Delete Feedback Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to delete feedback",
            error: error.message,
        });
    }
};