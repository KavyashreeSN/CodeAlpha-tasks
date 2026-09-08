import Project from "../models/Project.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// @desc    Get all projects (sorted: featured first, then by order, newest first)
// @route   GET /api/projects
// @access  Public
export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({
    featured: -1,
    order: 1,
    createdAt: -1,
  });

  res.status(200).json({ success: true, count: projects.length, data: projects });
});

// @desc    Get a single project by id
// @route   GET /api/projects/:id
// @access  Public
export const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  res.status(200).json({ success: true, data: project });
});

// @desc    Create a new project
// @route   POST /api/projects
// @access  Public (add auth middleware here if you need to lock this down later)
export const createProject = asyncHandler(async (req, res) => {
  const { title, description, techStack, githubUrl, liveUrl, imageUrl, featured, order } =
    req.body;

  const project = await Project.create({
    title,
    description,
    techStack,
    githubUrl,
    liveUrl,
    imageUrl,
    featured,
    order,
  });

  res.status(201).json({ success: true, data: project });
});

// @desc    Update an existing project
// @route   PUT /api/projects/:id
// @access  Public
export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, data: updated });
});

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Public
export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }

  await project.deleteOne();

  res.status(200).json({ success: true, data: {} });
});
