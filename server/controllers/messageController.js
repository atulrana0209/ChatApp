const Message = require('../models/Message');

// @desc    Get all messages
// @route   GET /api/messages
// @access  Private
const getMessages = async (req, res) => {
  try {
    const messages = await Message.find()
      .populate('sender', 'username')
      .sort({ timestamp: 1 }); // 1 for ascending order (oldest to newest)
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMessages,
};
