const OpenAI = require("openai");

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

function fallbackCaption(topic, tone = "sarcastic") {
  const templates = {
    sarcastic: `Me pretending this is fine: ${topic}`,
    dark: `When ${topic} happens and your soul leaves the chat`,
    wholesome: `${topic}, but everyone supports each other for once`,
  };

  return templates[tone] || templates.sarcastic;
}

async function generateCaption(topic, tone = "sarcastic") {
  if (!topic || !topic.trim()) {
    throw new Error("Topic is required");
  }

  if (!client) {
    return fallbackCaption(topic, tone);
  }

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You generate short meme captions." },
      {
        role: "user",
        content: `Create one short ${tone} meme caption about: ${topic}`,
      },
    ],
    temperature: 0.9,
    max_tokens: 40,
  });

  return (response.choices[0]?.message?.content || fallbackCaption(topic, tone)).trim();
}

module.exports = { generateCaption };
