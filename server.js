const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/Database.js");
const authRoutes = require("./routes/authRoutes.js");
const profileRouter = require("./routes/profileRouter.js");
const syllabusRouter = require("./routes/syllabusRotes.js");
const studyPlanRouter = require("./routes/studyPlan.js");
const flashcardRoutes = require("./routes/FlashRoutes.js");
const quizRoutes = require("./routes/QuizRoutes.js");
const cookieParser = require("cookie-parser");
const cors = require("cors"); 

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true, 
  })
);

app.use("/", authRoutes);
app.use("/", profileRouter);
app.use("/", syllabusRouter);
app.use("/", studyPlanRouter);
app.use("/", flashcardRoutes);
app.use("/", quizRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
