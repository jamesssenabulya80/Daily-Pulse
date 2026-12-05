import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Simple in-memory news cache
const newsCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

app.get("/", (req, res) => {
  res.json({
    message: "DailyPulse API is running",
  });
});

// Get news articles
app.get("/api/news", async (req, res) => {
  try {
    const { country, category, q } = req.query;

    const cacheKey = JSON.stringify({
      country,
      category,
      q,
    });

    // Check cache first
    const cachedData = newsCache.get(cacheKey);

    if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
      console.log("Serving news from cache");

      return res.json(cachedData.data);
    }

    const apiKey = process.env.NEWSDATA_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        message: "News API key is not configured",
      });
    }

    // Build NewsData.io request
    const newsUrl = new URL("https://newsdata.io/api/2/news");

    newsUrl.searchParams.set("apikey", apiKey);
    newsUrl.searchParams.set("language", "en");
    newsUrl.searchParams.set("size", "10");

    if (country) {
      newsUrl.searchParams.set("country", country);
    }

    if (category && category !== "home") {
      newsUrl.searchParams.set("category", category);
    }

    if (q) {
      newsUrl.searchParams.set("q", q);
    }

    const response = await fetch(newsUrl);

    const data = await response.json();

    if (!response.ok || data.status === "error") {
      return res.status(response.status || 502).json({
        message: data.results?.message || "Failed to fetch news",
      });
    }

    const newsData = {
      results: data.results || [],
      nextPage: data.nextPage || null,
    };

    // Save response in cache
    newsCache.set(cacheKey, {
      data: newsData,
      timestamp: Date.now(),
    });

    res.json(newsData);
  } catch (error) {
    console.error("News API error:", error.message);

    res.status(500).json({
      message: "Something went wrong while fetching news",
    });
  }
});

app.listen(PORT, () => {
  console.log(`DailyPulse backend running on http://localhost:${PORT}`);
});
