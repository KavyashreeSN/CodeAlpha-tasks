const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');
const auth = require('../middleware/auth');

const router = express.Router();
router.use(auth);

const validateTask = ({ title, dueDate, priority, status }) => {
  if (!title?.trim()) return 'Title is required';
  if (title.trim().length > 120) return 'Title must be 120 characters or fewer';
  if (!dueDate || Number.isNaN(new Date(dueDate).getTime())) return 'A valid due date is required';
  if (priority && !['Low', 'Medium', 'High'].includes(priority)) return 'Invalid priority';
  if (status && !['Pending', 'Completed'].includes(status)) return 'Invalid status';
  return null;
};

router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) { next(error); }
});

router.post('/', async (req, res, next) => {
  try {
    const message = validateTask(req.body);
    if (message) return res.status(400).json({ message });
    const task = await Task.create({ ...req.body, title: req.body.title.trim(), user: req.userId });
    res.status(201).json(task);
  } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Task not found' });
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error) { next(error); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const message = validateTask(req.body);
    if (message) return res.status(400).json({ message });
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { ...req.body, title: req.body.title.trim() },
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error) { next(error); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (error) { next(error); }
});

module.exports = router;
