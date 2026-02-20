import mongoose from "mongoose";

/* =========================
   Section Structure Schema
   (Paper Blueprint)
========================= */
const sectionSchema = new mongoose.Schema(
  {
    id: Number,
    name: String,
    questionType: String,
    bloomsLevel: [String],
    numQuestions: Number,
    answerAny: Number,
    marksPerQuestion: Number,
    totalMarks: Number,
  },
  { _id: false }
);

/* =========================
   Individual Question Schema
========================= */
const questionSchema = new mongoose.Schema(
  {
    id: String,
    text: String,
    marks: Number,
    bloomsLevel: String,
    options: [String], // only used for MCQ
    answer: String,
    correctAnswer: String,
  },
  { _id: false }
);

/* =========================
   Generated Section Schema
   ⭐ IMPORTANT FIX
========================= */
const generatedSectionSchema = new mongoose.Schema(
  {
    section: String,            // "Multiple Choice Questions"
    questionType: String,       // mcq / objective / short / long

    bloomsLevel: [String],      // ["remembering"]

    marksPerQuestion: Number,
    answerAny: Number,

    questions: [questionSchema] // nested question list
  },
  { _id: false }
);

/* =========================
   Main Question Paper Schema
========================= */
const questionPaperSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    headerDetails: {
      collegeName: String,
      examName: String,
      subjectName: String,
      year: String,
      duration: String,
      department: String,
    },

    rawText: String,

    topics: [String],

    /* Paper blueprint */
    paperStructure: [sectionSchema],

    /* ⭐ Generated AI Questions */
    generatedQuestions: [generatedSectionSchema],

    outputType: String,
  },
  { timestamps: true }
);

export default mongoose.model("QuestionPaper", questionPaperSchema);
