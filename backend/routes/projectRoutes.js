const express = require("express");
const Project = require("../models/Project");
const router = express.Router();

// POST project
router.post("/", async (req, res) => {
  const { imageUrl, name, description } = req.body;

  if (!imageUrl || !name || !description) {
    return res.status(400).json({ error: "All fields required" });
  }

  const project = new Project({ imageUrl, name, description });
  await project.save();

  res.json(project);
});

// GET projects
router.get("/", async (req, res) => {
  res.json(await Project.find());
});

module.exports = router;
