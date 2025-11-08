require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Mount testing routes so you can quickly check endpoints in Postman:
// GET  /route/health  -> quick health check
// POST /route/echo    -> echoes JSON payload
app.use("/route", require("./route"));

const PORT = process.env.PORT || 3001;

app.get("/health", (req, res) => {
  res.json({ ok: true, env: process.env.NODE_ENV || "development" });
});

// Example POST endpoint for AI/prediction — returns a dummy response
app.post("/predict", (req, res) => {
  const { input } = req.body || {};
  // Replace with actual model call or AI integration later
  res.json({ input, prediction: "dummy-prediction", timestamp: Date.now() });
});

// AI chat route (wraps Perplexity client if available)
let PerplexityClient = null;
try {
  // try to require the Perplexity client; if it's ESM-only this may fail
  const Perplexity = require("@perplexity-ai/perplexity_ai");
  PerplexityClient = new Perplexity({
    apiKey: process.env.PERPLEXITY_API_KEY || "",
  });
} catch (err) {
  // If requiring the package fails, we'll fall back to echo mode
  // eslint-disable-next-line no-console
  console.warn(
    "Perplexity client not available or failed to load. /ai-chat will run in echo mode."
  );
}

app.post("/ai-chat", async (req, res) => {
  const { query, age, context } = req.body || {};
  if (!query)
    return res.status(400).json({ success: false, error: "query is required" });

  const systemPrompt = `You are a helpful vaccination assistant for Bangladesh.\n\nYour responsibilities:\n- Provide accurate vaccine recommendations based on age and health conditions\n- Explain the Bangladesh EPI (Expanded Programme on Immunization) schedule\n- Give information about vaccine safety and side effects\n- Suggest nearby vaccination centers when asked\n- Provide health awareness and disease prevention tips\n\nGuidelines:\n- Always cite official sources (WHO, Bangladesh DGHS, UNICEF)\n- Use simple, clear language\n- Prioritize safety and accuracy\n- For medical emergencies, advise consulting a healthcare provider\n${
    age ? `\nUser's age: ${age} years` : ""
  }\n${context ? `\nConversation context: ${context}` : ""}`;

  if (!PerplexityClient || !process.env.PERPLEXITY_API_KEY) {
    // Try OpenAI as a fallback if it's available and configured
    try {
      const { OpenAI } = require("openai");
      if (process.env.OPENAI_API_KEY) {
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const chat = await openai.chat.completions.create({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: query },
          ],
          max_tokens: 1000,
          temperature: 0.3,
        });
        const openaiResp = chat.choices?.[0]?.message?.content || "No response";
        return res.json({
          success: true,
          response: openaiResp,
          citations: [],
          relatedQuestions: [],
        });
      }
    } catch (openaiErr) {
      // continue to fallback echo if openai not available
      // eslint-disable-next-line no-console
      console.warn(
        "OpenAI client not available or failed to run. Falling back to local echo."
      );
    }

    // fallback: do a safe echo response (useful for local dev without API key)
    return res.json({
      success: true,
      fallback: true,
      response: `Echo (AI not configured): ${query}`,
      citations: [],
      relatedQuestions: [],
    });
  }

  try {
    const completion = await PerplexityClient.chat.completions.create({
      model: "llama-3.1-sonar-large-128k-online",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: query },
      ],
      max_tokens: 2000,
      temperature: 0.3,
      top_p: 0.9,
      search_domain_filter: ["dghs.gov.bd", "who.int", "unicef.org"],
      return_images: false,
      return_related_questions: true,
      search_recency_filter: "month",
      top_k: 0,
      stream: false,
      presence_penalty: 0,
      frequency_penalty: 1,
    });

    const response = completion.choices?.[0]?.message?.content || "No response";
    const citations = completion.citations || [];
    const relatedQuestions = completion.related_questions || [];

    res.json({ success: true, response, citations, relatedQuestions });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Perplexity API Error:", error);
    res.status(500).json({
      success: false,
      error: error?.message || "Failed to process request",
    });
  }
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`AI backend listening on http://localhost:${PORT}`);
});
