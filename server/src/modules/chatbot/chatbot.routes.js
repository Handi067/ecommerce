const express = require('express');
const { askQuestion, getHistory } = require('./chatbot.controller');
const { authenticate } = require('../../middlewares/auth');

const router = express.Router();

router.use(authenticate);
router.post('/', askQuestion);
router.get('/history', getHistory);

module.exports = router;
