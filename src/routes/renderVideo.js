import path from "path";
import { fileURLToPath } from "url";
import fs from "fs/promises";
import { bundle } from "@remotion/bundler";
import { renderMedia } from "@remotion/renderer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function renderReelVideo(inputProps) {
    try {
        console.log("📦 [RENDER] Bundling Remotion project...");
        console.log("📝 [RENDER] Input props received:", JSON.stringify(inputProps, null, 2));

        const entry = path.resolve(__dirname, "../../video-renderer/src/index.js");
        console.log("🔍 [RENDER] Entry file path:", entry);

        try {
            await fs.access(entry);
            console.log("✅ [RENDER] Entry file exists");
        } catch {
            console.error("❌ [RENDER] Entry file NOT found!");
            throw new Error(`Entry file missing: ${entry}`);
        }

        console.log("🔄 [RENDER] Starting bundle process...");
        const bundleLocation = await bundle({
            entryPoint: entry,
            webpackOverride: (config) => {
                console.log("🔧 [RENDER] Webpack config applied");
                return config;
            },
        });
        console.log("✅ [RENDER] Bundle ready:", bundleLocation);

        const outDir = path.resolve(process.cwd(), "out");
        await fs.mkdir(outDir, { recursive: true });
        const outputLocation = path.resolve(outDir, `reel-${Date.now()}.mp4`);
        console.log("🎬 [RENDER] Output location:", outputLocation);

        const startTime = Date.now();
        let progressReceived = false;
        let lastProgressTime = Date.now();

        console.log("🎬 [RENDER] Starting render with Remotion...");
        console.log("🔗 [RENDER] Serve URL:", bundleLocation);
        console.log("🎬 [RENDER] Composition: ReelVideo");
        console.log("⏱️ [RENDER] delayRender timeout: 30 seconds");

        const renderPromise = renderMedia({
            composition: "ReelVideo",
            serveUrl: bundleLocation,
            codec: "h264",
            outputLocation,
            inputProps,
            logLevel: "verbose",
            concurrency: 1, // Try with 1 first to see if it's a concurrency issue
            onProgress: ({ progress, renderedFrames, totalFrames, currentFrame }) => {
                progressReceived = true;
                lastProgressTime = Date.now();
                console.log(`✅ [RENDER] Progress callback triggered!`);
                console.log(`⏳ [RENDER] Progress: ${(progress * 100).toFixed(2)}% | Frame: ${currentFrame}/${totalFrames} | Elapsed: ${((Date.now() - startTime) / 1000).toFixed(1)}s`);
            },
        });

        const progressMonitor = setInterval(() => {
            const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
            if (!progressReceived) {
                console.log(`⚠️ [RENDER] WARNING: No progress updates yet! (${elapsed}s elapsed)`);
                console.log(`⚠️ [RENDER] Check if your ReelVideo composition has delayRender() or async operations`);
            } else {
                console.log(`⏱️ [RENDER] Still rendering... (${elapsed}s elapsed)`);
            }
        }, 5000);

        const renderTimeout = setTimeout(() => {
            clearInterval(progressMonitor);
            console.error("❌ [RENDER] Timeout: Render took too long (10 minutes)");
            if (!progressReceived) {
                console.error("❌ [RENDER] ISSUE: No progress was ever received!");
                console.error("❌ [RENDER] This usually means:");
                console.error("   - ReelVideo composition has an error");
                console.error("   - delayRender() is never called");
                console.error("   - Composition duration is 0");
            }
            process.exit(1);
        }, 600000);

        await renderPromise;
        clearTimeout(renderTimeout);
        clearInterval(progressMonitor);

        const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
        console.log(`🎉 [RENDER] Finished in ${totalTime}s`);
        console.log(`📁 [RENDER] Video saved to: ${outputLocation}`);

        return outputLocation;
    } catch (error) {
        console.error("❌ [RENDER] Error:", error.message);
        console.error("❌ [RENDER] Stack:", error.stack);
        throw error;
    }
}