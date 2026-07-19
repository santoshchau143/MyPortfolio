const express = require("express");
const router = express.Router();

const {
  createSkill,
  getSkills,
  deleteSkill,
} = require("../controllers/skillController");

const auth = require("../middleware/auth");

// Public Route
// Anyone visiting portfolio can see skills
router.get("/", getSkills);

// Protected Route
// Only admin can add skill
router.post("/", auth, createSkill);

// Protected Route
// Only admin can delete skill
router.delete("/:id", auth, deleteSkill);

module.exports = router;
