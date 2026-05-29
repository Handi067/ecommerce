const chatbotService = require('./chatbot.service');

const askQuestion = (req, res) => {
  const userId = req.user?.id || 'guest';
  const message = req.body.message || req.body.query || '';
  const result = chatbotService.ask({ userId, message });
  res.json({ message: result.message, reply: result.reply, createdAt: result.createdAt });
};

const getHistory = (req, res) => {
  const userId = req.user?.id || 'guest';
  res.json({ history: chatbotService.history(userId) });
};

module.exports = { askQuestion, getHistory };
