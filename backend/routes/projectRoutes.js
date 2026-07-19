const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
  deleteProject,
} = require("../controllers/projectController");

const auth = require("../middleware/auth");
const upload = require("../middleware/uploads");

// Public
router.get("/", getProjects);

// Admin Only
// "image" must match FormData field name
router.post(
  "/",
  auth,
  upload.single("image"),
  createProject
);

// Admin Only
router.delete(
  "/:id",
  auth,
  deleteProject
);

module.exports = router;