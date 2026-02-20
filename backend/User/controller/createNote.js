import Note from "../model/NoteSchema.js";

// Create a new note / question paper
export const createNote = async (req, res) => {
    try {
        const { title, sections, answerLength, difficulty } = req.body;

        console.log("BODY:", req.body);
        console.log("USER:", req.user);

        if (!sections || !Array.isArray(sections) || sections.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one section is required"
            });
        }

        const finalTitle =
            title && title.trim() !== "" ? title : "Study Notes";

        const newNote = new Note({
            title: finalTitle,
            sections,
            answerLength,
            difficulty,
            createdBy: req.user?.userId
        });

        await newNote.save();

        res.status(201).json({
            success: true,
            message: "Note created successfully",
            data: newNote
        });

    } catch (error) {
        console.error("Create Note Error:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all notes
export const getNotes = async (req, res) => {
    try {
        let filter = {};

        // Apply filter based on role
        if (req.user.role === "user") {
            filter.createdBy = req.user.userId; // Only their own notes
        }
        // Admin → no filter → get all notes

        const notes = await Note.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: notes.length,
            data: notes,
        });
    } catch (error) {
        console.error("Get Notes Error:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch notes",
            error: error.message,
        });
    }
};


// Get single note by ID
// export const getNoteById = async (req, res) => {
//     try {
//         const { id } = req.params;

//         const note = await Note.findById(id);

//         if (!note) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Note not found"
//             });
//         }

//         return res.status(200).json({
//             success: true,
//             data: note
//         });

//     } catch (error) {
//         console.error("Get Note By ID Error:", error);
//         return res.status(500).json({
//             success: false,
//             message: "Server error"
//         });
//     }
// };

// Delete note by ID
export const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;



        const note = await Note.findById(id);
        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        await note.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully"
        });

    } catch (error) {
        console.error("Delete Note Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};


export const updateNote = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, sections, answerLength, difficulty } = req.body;

        console.log("bofy : ", req.body);

        console.log(id, "id");

        const userId = req.user.userId;

        // Find note
        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found"
            });
        }

        // 🔐 Security: Only owner can edit
        if (note.createdBy.toString() !== userId) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to edit this note"
            });
        }

        // Validation
        if (sections && (!Array.isArray(sections) || sections.length === 0)) {
            return res.status(400).json({
                success: false,
                message: "Sections must be a non-empty array"
            });
        }

        // Update fields
        note.title = title?.trim() || note.title;
        note.sections = sections || note.sections;
        note.answerLength = answerLength || note.answerLength;
        note.difficulty = difficulty || note.difficulty;

        await note.save();

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            data: note
        });

    } catch (error) {
        console.error("Update Note Error:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
