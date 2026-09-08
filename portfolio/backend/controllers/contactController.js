import Contact from "../models/Contact.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// @desc    Submit a contact form message
// @route   POST /api/contact
// @access  Public
export const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Basic presence validation beyond the schema, to return a clean 400 early
  if (!name || !email || !message) {
    res.status(400);
    throw new Error("Name, email and message are required");
  }

  const contact = await Contact.create({ name, email, subject, message });

  res
    .status(201)
    .json({ success: true, message: "Message sent successfully", data: contact });
});

// @desc    Get all contact messages (e.g. for a future admin view)
// @route   GET /api/contact
// @access  Public (consider protecting this route before going live)
export const getContactMessages = asyncHandler(async (req, res) => {
  const messages = await Contact.find().sort({ createdAt: -1 });

  res.status(200).json({ success: true, count: messages.length, data: messages });
});
