import express from "express";
import { renderReelVideo } from "./renderVideo.js";

const router = express.Router();

router.post("/generate-reel", async (req, res) => {
    try {
        const { title, captions, theme } = req.body;
        const videoPath = await renderReelVideo({
            title,
            captions,
            theme,
        });
        res.json({
            success: true,
            videoUrl: videoPath,
        });
    } catch (err) {
        console.error("❌ [API] Video render failed");
        console.error(err);
        res.status(500).json({
            success: false,
            error: err.message,
        });
    }
});

export default router;
