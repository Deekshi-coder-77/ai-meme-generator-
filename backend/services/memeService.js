const { createCanvas, loadImage } = require("canvas");
const path = require("path");
const fs = require("fs");

const { wrapText } = require("../utils/textFormatter");

const templateMap = {
  drake: path.join(__dirname, "../templates/drake.jpg"),
};

function drawCaption(ctx, caption, y, canvasWidth) {
  const maxWidth = canvasWidth - 80;
  const lines = wrapText(ctx, caption, maxWidth);

  lines.forEach((line, index) => {
    const lineY = y + index * 48;
    ctx.strokeText(line, 40, lineY);
    ctx.fillText(line, 40, lineY);
  });
}

async function baseCanvas(templatePath) {
  try {
    const img = await loadImage(templatePath);
    const canvas = createCanvas(img.width, img.height);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    return { canvas, ctx };
  } catch {
    const canvas = createCanvas(900, 900);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ececec";
    ctx.fillRect(0, 0, 900, 450);
    ctx.fillStyle = "#d6f5d6";
    ctx.fillRect(0, 450, 900, 450);
    return { canvas, ctx };
  }
}

async function createMeme(caption, template = "drake") {
  const templatePath = templateMap[template] || templateMap.drake;
  const { canvas, ctx } = await baseCanvas(templatePath);

  ctx.font = "bold 44px Impact";
  ctx.fillStyle = "white";
  ctx.strokeStyle = "black";
  ctx.lineWidth = 4;
  ctx.textBaseline = "top";

  drawCaption(ctx, caption, 40, canvas.width);
  drawCaption(ctx, caption, canvas.height / 2 + 40, canvas.width);

  const outputDir = path.join(__dirname, "../output");
  fs.mkdirSync(outputDir, { recursive: true });

  const filename = `meme-${Date.now()}.png`;
  const outputPath = path.join(outputDir, filename);
  fs.writeFileSync(outputPath, canvas.toBuffer("image/png"));

  return `/generated/${filename}`;
}

module.exports = { createMeme };
