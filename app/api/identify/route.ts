import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

// Initialize the Gemini SDK
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // 1. Convert File to ArrayBuffer then to Base64
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 2. Initialize the model
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      // Optional: Add system instructions to give Pixplain its personality
      systemInstruction: "You are Pixplain. Your goal is to identify and explain images clearly and concisely. Break down complex visual elements into simple, understandable terms.",
    });

    // 3. Prepare the parts for the prompt
    const prompt = "Explain what is happening in this image in detail.";
    const imagePart = {
      inlineData: {
        data: buffer.toString("base64"),
        mimeType: file.type,
      },
    };

    // 4. Generate content
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ explanation: text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: "Failed to process image" }, { status: 500 });
  }
}