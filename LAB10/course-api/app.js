const express = require("express");
const cors = require("cors");
const courseRouter = require("./routes/courseRouter");

const app = express();

// Built-in middleware to parse JSON bodies
app.use(express.json());

// Enable CORS (allows CLIENT_URL in production or all origins if unset)
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
  })
);

// Application-level logger middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Home route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Course Management API" });
});

// Health check endpoint (for Railway & CI)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Mount the courses router
app.use("/courses", courseRouter);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

module.exports = app;
