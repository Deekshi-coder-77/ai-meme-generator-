const express = require("express");

const { generateCaption } = require("../services/aiService");
const { createMeme } = require("../services/memeService");

const router = express.Router();

router.post("/", async (req, res) => {
  const { topic, tone = "sarcastic", template = "drake" } = req.body;

  try {
    const caption = await generateCaption(topic, tone);
    const imageUrl = await createMeme(caption, template);

    res.json({
      success: true,
      caption,
      imageUrl,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Something went wrong",
    });
  }
});

module.exports = router;
