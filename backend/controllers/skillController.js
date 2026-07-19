const Skill = require("../models/Skill");

// ==========================
// Add New Skill
// ==========================

const createSkill = async (req, res) => {
  try {
    const { name, percentage, iconClass } = req.body;

    // Validation
    if (!name || percentage === undefined || !iconClass) {
      return res.status(400).json({
        success: false,
        message: "Name, percentage and icon class are required",
      });
    }

    // Create Skill
    const skill = await Skill.create({
      name,
      percentage,
      iconClass,
    });

    res.status(201).json({
      success: true,
      message: "Skill added successfully",
      data: skill,
    });
  } catch (error) {
    console.error("Create Skill Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Get All Skills
// ==========================

const getSkills = async (req, res) => {
  try {
    const skills = await Skill.find().sort({
      createdAt: 1,
    });

    res.status(200).json({
      success: true,
      data: skills,
    });
  } catch (error) {
    console.error("Get Skills Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Delete Skill
// ==========================

const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Skill deleted successfully",
    });
  } catch (error) {
    console.error("Delete Skill Error:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Export Functions
// ==========================

module.exports = {
  createSkill,
  getSkills,
  deleteSkill,
};
