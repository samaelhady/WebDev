const express = require("express");
const mongoose = require("mongoose");
const Courses = require("../models/Course");

const router = express.Router();

// Router-level middleware to validate MongoDB ObjectId on :id routes
router.param("id", (req, res, next, id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid course ID format" });
  }
  next();
});

// CREATE a new course: POST /courses
router.post("/", async (req, res) => {
  try {
    const newCourse = await Courses.create(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Failed to create course" });
  }
});

// READ all courses (with optional ?category= or ?instructorName= filters): GET /courses
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.instructorName) {
      filter.instructorName = req.query.instructorName;
    }

    const courses = await Courses.find(filter);
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch courses" });
  }
});

// READ a single course by ID: GET /courses/:id
router.get("/:id", async (req, res) => {
  try {
    const course = await Courses.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch course" });
  }
});

// UPDATE a course by ID: PUT /courses/:id
router.put("/:id", async (req, res) => {
  try {
    const updatedCourse = await Courses.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json(updatedCourse);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: "Failed to update course" });
  }
});

// DELETE a course by ID: DELETE /courses/:id
router.delete("/:id", async (req, res) => {
  try {
    const deletedCourse = await Courses.findByIdAndDelete(req.params.id);

    if (!deletedCourse) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.json({
      message: "Course deleted successfully",
      course: deletedCourse,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete course" });
  }
});

module.exports = router;
