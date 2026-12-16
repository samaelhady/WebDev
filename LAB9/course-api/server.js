require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = process.env.PORT || 5000;

// Built-in middleware to parse JSON bodies
app.use(express.json());

// Application-level logger middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Home route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Course Management API" });
});

// Mount the courses router
app.use("/courses", courseRouter);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Connect to MongoDB and start the server
const connectDatabase = async () => {
  if (process.env.MONGO_URI) {
    await mongoose.connect(process.env.MONGO_URI);
    return;
  }

  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/course-api", {
      serverSelectionTimeoutMS: 2000,
    });
  } catch {
    const { MongoMemoryServer } = require("mongodb-memory-server");
    const mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri(), { dbName: "course-api" });
  }
};

const startServer = async () => {
  try {
    await connectDatabase();
    console.log("Successful Connection to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log("Press Ctrl+C to stop the server");
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
