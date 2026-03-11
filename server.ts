import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "The Paddock API is live" });
  });

  // Placeholder for live F1 data API
  app.get("/api/race-data", (req, res) => {
    res.json({
      race: "Monaco Grand Prix",
      year: 2025,
      status: "upcoming",
      countdown: {
        days: 2,
        hours: 14,
        minutes: 35
      }
    });
  });

  // VModel API Proxy
  app.post("/api/vmodel/create", async (req, res) => {
    try {
      const apiKey = process.env.VMODEL_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "VMODEL_API_KEY not configured" });
      }

      const response = await fetch("https://api.vmodel.ai/api/tasks/v1/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify(req.body)
      });

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("VModel Create Error:", error);
      res.status(500).json({ error: "Failed to create VModel task" });
    }
  });

  app.get("/api/vmodel/status/:id", async (req, res) => {
    try {
      const apiKey = process.env.VMODEL_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "VMODEL_API_KEY not configured" });
      }

      const response = await fetch(`https://api.vmodel.ai/api/tasks/v1/get?id=${req.params.id}`, {
        headers: {
          "Authorization": `Bearer ${apiKey}`
        }
      });

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("VModel Status Error:", error);
      res.status(500).json({ error: "Failed to get VModel task status" });
    }
  });

  // Gemini API Proxy
  app.post("/api/gemini", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY not configured" });
      }

      const { model = "gemini-2.0-flash", contents, system_instruction, generationConfig } = req.body;

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction,
            contents,
            generationConfig
          })
        }
      );

      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("Gemini Proxy Error:", error);
      res.status(500).json({ error: "Failed to reach Gemini API" });
    }
  });

  // Ergast API Proxy with Retry Logic
  app.use("/api/ergast", async (req, res) => {
    // Extract the path after /api/ergast
    const ergastPath = req.path.replace(/^\//, "");
    const query = req.url.split("?")[1] || "";
    
    if (!ergastPath) {
      return res.status(400).json({ error: "Missing Ergast path" });
    }

    const jolpicaUrl = `https://api.jolpica.net/ergast/f1/${ergastPath}${query ? "?" + query : ""}`;
    const ergastLegacyUrl = `https://ergast.com/api/f1/${ergastPath}${query ? "?" + query : ""}`;

    console.log(`[Ergast Proxy] Requesting: ${ergastPath} (Full: ${jolpicaUrl})`);

    const fetchWithRetry = async (url: string, retries = 3): Promise<Response> => {
      for (let i = 0; i <= retries; i++) {
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout
          
          const response = await fetch(url, { 
            signal: controller.signal,
            headers: { 
              'User-Agent': 'ThePaddock-F1-App/1.1 (Educational Project)',
              'Accept': 'application/json'
            }
          });
          clearTimeout(timeoutId);
          
          if (response.ok) return response;
          if (i === retries) return response;
        } catch (err) {
          if (i === retries) throw err;
          await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
        }
      }
      throw new Error("Max retries reached");
    };

    const tryFetch = async (url: string) => {
      try {
        const response = await fetchWithRetry(url);
        const contentType = response.headers.get("content-type") || "";
        
        if (response.ok && contentType.includes("application/json")) {
          const data = await response.json();
          return { success: true, data, status: response.status };
        }
        
        // Read body as text for debugging if not JSON
        const text = await response.text();
        console.warn(`[Ergast Proxy] Non-JSON response from ${url}: ${response.status} ${contentType}. Body start: ${text.substring(0, 100)}`);
        
        return { 
          success: false, 
          status: response.status, 
          isHtml: contentType.includes("text/html"),
          error: `API returned ${response.status} ${contentType}`
        };
      } catch (e) {
        console.error(`[Ergast Proxy] Fetch error for ${url}:`, e);
        return { success: false, status: 503, error: e instanceof Error ? e.message : String(e) };
      }
    };

    try {
      // Try Jolpica first
      const result = await tryFetch(jolpicaUrl);
      if (result.success) {
        return res.json(result.data);
      }
      
      console.warn(`[Ergast Proxy] Jolpica failed, trying legacy. Error: ${result.error}`);
      
      // Fallback to legacy Ergast
      const legacyResult = await tryFetch(ergastLegacyUrl);
      if (legacyResult.success) {
        return res.json(legacyResult.data);
      }
      
      res.status(legacyResult.status || 503).json({ 
        error: "F1 Data Service Unavailable",
        details: "Both API mirrors failed to return valid data.",
        jolpicaError: result.error,
        legacyError: legacyResult.error
      });
    } catch (criticalError) {
      console.error("[Ergast Proxy] Critical Unhandled Error:", criticalError);
      res.status(500).json({ error: "Internal Proxy Error" });
    }
  });

  // Weather API Proxy (Open-Meteo)
  app.get("/api/weather", async (req, res) => {
    try {
      const query = req.url.split("?")[1] || "";
      const baseUrl = "https://api.open-meteo.com/v1/forecast";
      const url = `${baseUrl}${query ? "?" + query : ""}`;

      const response = await fetch(url);
      const data = await response.json();
      res.status(response.status).json(data);
    } catch (error) {
      console.error("Weather Proxy Error:", error);
      res.status(500).json({ error: "Failed to reach Weather API" });
    }
  });

  // Fallback for any other /api routes to prevent HTML fallback
  app.all("/api/*", (req, res) => {
    res.status(404).json({ error: "API route not found" });
  });

  // Global API Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (req.path.startsWith("/api/")) {
      console.error("[API Error Handler]:", err);
      return res.status(500).json({ 
        error: "Internal Server Error", 
        message: err.message || "An unexpected error occurred" 
      });
    }
    next(err);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The Paddock server running on http://localhost:${PORT}`);
  });
}

startServer();
