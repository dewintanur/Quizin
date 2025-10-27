// server.js
import express from "express";
import cors from "cors";
import translate from "@vitalets/google-translate-api";

const app = express();
app.use(cors());
app.use(express.json());

// endpoint translate
app.post("/api/translate", async (req, res) => {
  const { text, target } = req.body;
  try {
    const result = await translate(text, { to: target || "id" });
    res.json({ translatedText: result.text });
  } catch (err) {
    console.error("❌ Error translate:", err);
    res.status(500).json({ translatedText: text });
  }
});

app.listen(5000, () =>
  console.log("✅ Server translate jalan di http://localhost:5000")
);
