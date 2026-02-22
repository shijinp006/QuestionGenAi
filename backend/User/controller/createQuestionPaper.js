import QuestionPaper from "../model/QuestionPaperSchema.js";

/* ================================
   CREATE QUESTION PAPER
================================ */
    export const createQuestionPaper = async (req, res) => {
        try {
            const studentId = req.user.userId;

            let {
                headerDetails,
                rawText,
                topics,
                paperStructure,
                generatedQuestions,
                outputType,
            } = req.body;

            /* ==============================
            SAFE JSON PARSING
            ============================== */

            if (typeof headerDetails === "string") {
                headerDetails = JSON.parse(headerDetails);
            }

            if (typeof topics === "string") {
                topics = JSON.parse(topics);
            }

            if (typeof paperStructure === "string") {
                paperStructure = JSON.parse(paperStructure);
            }

            if (typeof generatedQuestions === "string") {
                generatedQuestions = JSON.parse(generatedQuestions);
            }

            console.log("✅ Parsed Questions:");
            console.dir(generatedQuestions, { depth: null });

            /* ==============================
            SAVE DIRECTLY (NO FLATTEN)
            ============================== */

            const newPaper = new QuestionPaper({
                studentId,
                headerDetails,
                rawText,
                topics,
                paperStructure,
                generatedQuestions,
                outputType,
            });

            const savedPaper = await newPaper.save();

            res.status(201).json({
                success: true,
                message: "Question paper saved successfully",
                data: savedPaper,
            });

        } catch (error) {
            console.error("❌ Error:", error);
            res.status(500).json({ error: error.message });
        }
    };


export const getStudentPapers = async (req, res) => {
  try {
    let filter = {};

    // Check role from auth middleware
    if (req.user.role === "user") {
      // Students only see their own papers
      filter.studentId = req.user.userId;
    }
    // Admins see all → filter stays empty

    const papers = await QuestionPaper.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: papers.length,
      data: papers,
    });
  } catch (error) {
    console.error("Error fetching question papers:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch question papers",
      error: error.message,
    });
  }
};


export const updateQuestionPaper = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const paperId = req.params.id;

    let {
      headerDetails,
      rawText,
      topics,
      paperStructure,
      generatedQuestions,
      outputType,
    } = req.body;
   


    
    

    /* ==============================
       SAFE JSON PARSING
    ============================== */

 
    if (typeof headerDetails === "string") {
      headerDetails = JSON.parse(headerDetails);
    }

    if (typeof topics === "string") {
      topics = JSON.parse(topics);
    }

    if (typeof paperStructure === "string") {
      paperStructure = JSON.parse(paperStructure);
    }

    if (typeof generatedQuestions === "string") {
      generatedQuestions = JSON.parse(generatedQuestions);
    }

    /* ==============================
       FIND EXISTING PAPER
    ============================== */

    const existingPaper = await QuestionPaper.findOne({
      _id: paperId,
      studentId,
    });

    if (!existingPaper) {
      return res.status(404).json({
        success: false,
        message: "Question paper not found",
      });
    }

    /* ==============================
       UPDATE ONLY CHANGED FIELDS
    ============================== */

    if (headerDetails) {
      existingPaper.headerDetails = {
        ...existingPaper.headerDetails.toObject(),
        ...headerDetails,
      };
    }

    if (rawText) existingPaper.rawText = rawText;
    if (topics) existingPaper.topics = topics;
    if (paperStructure) existingPaper.paperStructure = paperStructure;
    if (generatedQuestions) existingPaper.generatedQuestions = generatedQuestions;
    if (outputType) existingPaper.outputType = outputType;

    /* ==============================
       SAVE UPDATED DOC
    ============================== */

    const updatedPaper = await existingPaper.save();

    res.status(200).json({
      success: true,
      message: "Question paper updated successfully",
      data: updatedPaper,
    });

  } catch (error) {
    console.error("❌ Update Error:", error);
    res.status(500).json({ error: error.message });
  }
};
export const deleteQuestionPaper = async (req, res) => {
  try {
    const studentId = req.user.userId;
    const paperId = req.params.id;

    console.log(paperId,"ppare");
    
    /* ==============================
       FIND & DELETE PAPER
    ============================== */

    const deletedPaper = await QuestionPaper.findOneAndDelete({
      _id: paperId,
      studentId,
    });

    if (!deletedPaper) {
      return res.status(404).json({
        success: false,
        message: "Question paper not found or already deleted",
      });
    }

    /* ==============================
       SUCCESS RESPONSE
    ============================== */

    res.status(200).json({
      success: true,
      message: "Question paper deleted successfully",
      data: deletedPaper,
    });

  } catch (error) {
    console.error("❌ Delete Error:", error);
    res.status(500).json({ error: error.message });
  }
};