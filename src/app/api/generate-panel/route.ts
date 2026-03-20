import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY! });

export async function POST(req: NextRequest) {
  try {
    const { sceneTitle, sceneDescription, characters, style } = await req.json();

    const characterDesc = characters
      ?.map((c: { name: string; description: string }) => `${c.name}: ${c.description}`)
      .join(", ") || "unnamed character";

    const prompt = `
      Create a single manga panel in ${style || "black and white manga"} style.
      Scene: ${sceneTitle}. ${sceneDescription}
      Characters: ${characterDesc}
      Art style: Clean manga linework, expressive faces, dynamic composition.
      Make it look like a professional manga panel with clear black and white ink illustration.
    `.trim();

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-preview-image-generation",
      contents: prompt,
      config: {
        responseModalities: ["TEXT", "IMAGE"],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        return NextResponse.json({
          image: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`
        });
      }
    }

    return NextResponse.json({ error: "No image returned" }, { status: 500 });
  } catch (err) {
    console.error("Image generation error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Image generation failed" },
      { status: 500 }
    );
  }
}
