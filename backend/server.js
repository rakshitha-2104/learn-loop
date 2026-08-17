const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const authenticateToken = require("./authMiddleware");
const pool = require("./db");
const { getBotResponse } = require("./aiBot");
const { getQuizDataForLanguage } = require("./quizData");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "LearnAI backend is running!" });
});

app.get("/api/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      message: "PostgreSQL connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Database connection failed" });
  }
});
// AI Chatbot endpoint - answers questions in all languages
app.post("/api/chat", async (req, res) => {
  try {
    const { message, language = "en" } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: "Message is required" });
    }

    const response = getBotResponse(message, language);

    res.json({
      reply: response,
      language,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not get AI response" });
  }
});

// Get all quizzes (subjects)
app.get("/api/quizzes", async (req, res) => {
  try {
    const language = req.query.language || "en";
    const quizData = getQuizDataForLanguage(language);

    const quizzes = Object.keys(quizData).map((subjectKey, index) => ({
      id: index + 1,
      subject: subjectKey,
      questionCount: quizData[subjectKey].length,
    }));

    res.json(quizzes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not get quizzes" });
  }
});

// Get questions for a specific quiz
app.get("/api/quizzes/:quizId/questions", async (req, res) => {
  try {
    const { quizId } = req.params;
    const language = req.query.language || "en";
    const quizData = getQuizDataForLanguage(language);

    const subjectKeys = Object.keys(quizData);
    const subjectKey = subjectKeys[parseInt(quizId) - 1];

    if (!subjectKey) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const questions = quizData[subjectKey].map((q, index) => ({
      id: index + 1,
      question: q.question,
      options: q.options,
    }));

    res.json({
      quizId: parseInt(quizId),
      subject: subjectKey,
      questions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not get quiz questions" });
  }
});

// Submit quiz answers and get score
app.post("/api/quizzes/:quizId/submit", async (req, res) => {
  try {
    const { quizId } = req.params;
    const { answers, language = "en" } = req.body;
    const quizData = getQuizDataForLanguage(language);

    const subjectKeys = Object.keys(quizData);
    const subjectKey = subjectKeys[parseInt(quizId) - 1];

    if (!subjectKey) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const questions = quizData[subjectKey];
    let correctCount = 0;

    questions.forEach((q, index) => {
      if (answers && answers[index] === q.answer) {
        correctCount++;
      }
    });

    const totalQuestions = questions.length;
    const score = Math.round((correctCount / totalQuestions) * 100);

    res.json({
      quizId: parseInt(quizId),
      subject: subjectKey,
      score,
      correctCount,
      totalQuestions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not submit quiz" });
  }
});

app.get("/api/subjects", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, description FROM subjects ORDER BY id"
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not get subjects" });
  }
});
app.get("/api/subjects/:subjectId/lessons", async (req, res) => {
  try {
    const { subjectId } = req.params;

    const result = await pool.query(
      `SELECT id, title, content, difficulty
       FROM lessons
       WHERE subject_id = $1
       ORDER BY id`,
      [subjectId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not get lessons" });
  }
});
app.post("/api/progress", authenticateToken, async (req, res) => {
  try {
    const { lesson_id, completed, score } = req.body;

    if (!lesson_id) {
      return res.status(400).json({
        message: "Lesson ID is required",
      });
    }

    const result = await pool.query(
      `INSERT INTO user_progress (user_id, lesson_id, completed, score)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, lesson_id)
       DO UPDATE SET
         completed = EXCLUDED.completed,
         score = EXCLUDED.score,
         updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [req.user.id, lesson_id, completed || false, score || 0]
    );

    res.json({
      message: "Progress saved successfully!",
      progress: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not save progress" });
  }
});

app.get("/api/progress", authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        lessons.id AS lesson_id,
        lessons.title,
        subjects.name AS subject,
        user_progress.completed,
        user_progress.score,
        user_progress.updated_at
       FROM user_progress
       JOIN lessons ON user_progress.lesson_id = lessons.id
       JOIN subjects ON lessons.subject_id = subjects.id
       WHERE user_progress.user_id = $1
       ORDER BY user_progress.updated_at DESC`,
      [req.user.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Could not get progress" });
  }
});
app.post("/api/auth/register", async (req, res) => {
  try {
    const { full_name, email, password, preferred_language = "en" } = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: "Full name, email, and password are required",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO users (full_name, email, password, preferred_language)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, preferred_language, created_at`,
      [full_name, email, hashedPassword, preferred_language]
    );

    res.status(201).json({
      message: "User registered successfully!",
      user: result.rows[0],
    });
  } catch (error) {
    console.error(error);

    if (error.code === "23505") {
      return res.status(409).json({
        message: "An account with this email already exists",
      });
    }

    res.status(500).json({ message: "Registration failed" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful!",
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        preferred_language: user.preferred_language,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed" });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});