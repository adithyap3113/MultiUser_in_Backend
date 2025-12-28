const collabQueue = require("../queue/collab.queue");
const express = require("express");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const Project = require("../models/project");
const User = require("../models/user");

const router = express.Router(); // ✅ THIS LINE WAS MISSING

/**
 * CREATE PROJECT (OWNER only)
 */
router.post(
  "/",
  auth,
  role("OWNER"),
  async (req, res) => {
    try {
      const project = await Project.create({
        name: req.body.name,
        description: req.body.description,
        ownerId: req.user.id
      });

      res.status(201).json(project);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

/**
 * LIST MY PROJECTS
 */
router.get(
  "/",
  auth,
  async (req, res) => {
    const projects = await Project.findAll({
      where: { ownerId: req.user.id }
    });
    res.json(projects);
  }
);

/**
 * ADD COLLABORATOR (OWNER only)
 */
router.post(
  "/:projectId/collaborators",
  auth,
  role("OWNER"),
  async (req, res) => {
    try {
      const { email, role: collaboratorRole } = req.body;

      const project = await Project.findByPk(req.params.projectId);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      if (project.ownerId !== req.user.id) {
        return res.status(403).json({ error: "Not project owner" });
      }

      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      await collabQueue.add("send-invite", {
        email,
        projectId: project.id
    });


      res.json({ message: "Collaborator added successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
);

module.exports = router;
