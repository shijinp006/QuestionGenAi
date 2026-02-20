    import mongoose from "mongoose";
    const sectionSchema = new mongoose.Schema({
        id: {
            type: String,
            default: () => randomUUID()
        },
        topic: {
            type: String,
            required: true,
            trim: true
        },
        answer: {
            type: String,
            required: true,
            trim: true
        }
    });
    const NoteSchema = new mongoose.Schema(
        {
            title: {
                type: String,
                required: true,
                trim: true
            },
            sections: {
                type: [sectionSchema],
                default: []
            },
            answerLength: {
                type: String,
                enum: ["short", "long"],
                default: "short"
            },
            difficulty: {
                type: String,
                enum: ["easy", "exam", "advanced"],
                default: "easy"
            },
            createdBy: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User", // optional if you track who generated
                required: false
            }
        },
        {
            timestamps: true
        }
    );

    export default mongoose.model("Note", NoteSchema);
