const express = require("express");
const { chat, chatStream, validateChatRequest } = require("../service/botservice");
const router = express.Router();

router.post("/chat", validateChatRequest, chat);
router.post("/chat/stream", validateChatRequest, chatStream);

module.exports = router;
