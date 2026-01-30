import express from "express";
import cors from "cors";

import thoughtRoutes from "./routes/thought.routes.js";
import articleRoutes from "./routes/article.routes.js";
import reelRoute from "./routes/video.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/thoughts", thoughtRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/reels", reelRoute);

export default app;
