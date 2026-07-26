const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_PATH = "/yotpo-previews";
const DOCS_DIR = path.join(__dirname, "docs");

app.get("/", (_req, res) => {
  res.redirect(`${BASE_PATH}/`);
});

app.use(BASE_PATH, express.static(DOCS_DIR, { index: "index.html" }));

app.listen(PORT, () => {
  console.log(
    `Local GitHub Pages preview: http://localhost:${PORT}${BASE_PATH}/`,
  );
});
