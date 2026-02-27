const express = require("express");
const cors = require("cors");

const memeRoute = require("./routes/generateMeme");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/generated", express.static("backend/output"));

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/meme", memeRoute);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
