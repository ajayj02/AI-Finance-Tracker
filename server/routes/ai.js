const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const router = express.Router();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" });

router.post("/insights", async (req, res) => {
  try {
    const { transactions } = req.body;

    if (!Array.isArray(transactions) || transactions.length === 0) {
      return res.status(400).json({ error: "Transactions array is required" });
    }

    const summary = transactions
      .map((t) => `${t.description}: $${t.amount} (${t.category})`)
      .join("\n");

    const prompt = `You are a personal finance advisor. Analyze these transactions and provide concise, actionable insights.

Transactions:
${summary}

Respond ONLY with a valid JSON object (no markdown, no code fences) in this exact format:
{ "summary": "brief spending analysis", "tips": ["tip1", "tip2", "tip3"], "topCategory": "category name", "totalSpent": number }`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Strip markdown code fences if present
    const jsonStr = text.replace(/^```(?:json)?\s*/, "").replace(/\s*```$/, "");
    const insights = JSON.parse(jsonStr);
    res.json(insights);
  } catch (err) {
    console.error("AI insights error:", err.message);
    res.status(500).json({ error: "Failed to generate insights" });
  }
});

router.get("/health", (req, res) => {
  res.status(200).json({ status: 'OK', message: 'AI service is healthy' });
});

module.exports = router;
