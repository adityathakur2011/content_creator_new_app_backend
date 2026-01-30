import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { zColor } from "@remotion/zod-types";

export const myCompSchema2 = z.object({
  title: z.string().default("Default Titles"),
  captions: z.array(
    z.object({
      text: z.string(),
      start: z.number(),
      end: z.number(),
    })
  ).default([]),
  theme: z.enum(["dark", "light"]).default("dark"),
  logoColor1: zColor().default("#91EAE4"),
  logoColor2: zColor().default("#86A8E7"),
});

export const Logo = ({
  title = "Default Title",
  captions = [],
  theme = "dark",
  logoColor1 = "#91EAE4",
  logoColor2 = "#86A8E7",
}) => {
  const videoConfig = useVideoConfig();
  const frame = useCurrentFrame();

  const bgColor = theme === "dark" ? "#000000" : "#FFFFFF";
  const textColor = theme === "dark" ? "#FFFFFF" : "#000000";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Simple Test - Remove Arc and Atom temporarily */}
      <div
        style={{
          fontSize: 48,
          fontWeight: "bold",
          color: textColor,
          textAlign: "center",
        }}
      >
        {title}
      </div>
      
      <div
        style={{
          fontSize: 32,
          color: textColor,
          marginTop: 40,
        }}
      >
        Frame: {frame} / {videoConfig.durationInFrames}
      </div>
    </AbsoluteFill>
  );
};