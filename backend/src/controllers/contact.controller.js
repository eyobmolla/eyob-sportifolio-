import ContactMessage from '../models/ContactMessage.js';
import { validateContactPayload } from '../utils/validators.js';

const VALID_STATUSES = new Set(['unread', 'read', 'archived']);

export async function submitMessage(req, res, next) {
  try {
    const { valid, errors, sanitized } = validateContactPayload(req.body);
    if (!valid) {
      return res.status(400).json({
        message: errors[0],
        errors,
      });
    }

    const created = await ContactMessage.create(sanitized);

    return res.status(201).json({
      message: 'Message received! Thank you for reaching out.',
      id: created._id,
    });
  } catch (error) {
    return next(error);
  }
}

export async function listMessages(req, res, next) {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ messages });
  } catch (error) {
    return next(error);
  }
}

export async function updateMessageStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!VALID_STATUSES.has(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: 'Message not found.' });
    }

    return res.status(200).json({ message: 'Message status updated.', data: updated });
  } catch (error) {
    return next(error);
  }
}

export async function deleteMessage(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await ContactMessage.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Message not found.' });
    }
    return res.status(200).json({ message: 'Message deleted.' });
  } catch (error) {
    return next(error);
  }
}
