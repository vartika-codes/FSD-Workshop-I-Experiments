import express from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(__dirname, "public", fileName);
    const content = await readFile(filePath, "utf-8");
    res.status(200).type("text/html").send(content);
  } catch (error) {
    console.error(`Error reading ${fileName}:`, error.message);
    res.status(500).send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
