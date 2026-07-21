import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined in environment variables.");
}
const genAI = new GoogleGenerativeAI(apiKey || '');

export async function POST(req: Request) {
  try {
    const { imageBase64, mimeType } = await req.json();

    if (!imageBase64 || !mimeType) {
      return NextResponse.json({ error: 'Missing image data' }, { status: 400 });
    }

    // Use the main gemini-3.5-flash model as it is the primary quota-bearing model for this API key
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

    const prompt = `
      You are an expert document parser. Extract the following information from this document (Aadhar, PAN, Income Certificate, etc.) and return it strictly as a JSON object with NO markdown formatting, just raw JSON.
      If a field is not found or you cannot determine it confidently, leave it empty or return "All" (for dropdowns).
      It is perfectly fine if you can only find 1 or 2 fields (like just Age and Gender from an Aadhaar card). Just return those and leave the rest empty.
      
      Fields to extract:
      {
        "age": "Estimated age as a number string (e.g., '25'), calculate from DOB if available",
        "gender": "Must be 'Male', 'Female', 'Transgender', or 'All'",
        "income": "Estimated annual income in rupees as a number string (e.g., '200000'). If not an income certificate, default to empty string ''",
        "caste_category": "Must be 'General', 'OBC', 'SC', 'ST', 'Minority', or 'All'",
        "occupation": "Must be 'Student', 'Farmer', 'Business', 'Unemployed', or 'All'",
        "state": "Must be 'Maharashtra', 'Delhi', 'Karnataka', 'All States', or 'All' based on the address"
      }
    `;

    const imageParts = [
      {
        inlineData: {
          data: imageBase64,
          mimeType,
        },
      },
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const responseText = result.response.text();
    
    // Clean up potential markdown blocks from Gemini response
    let cleanJson = responseText.replace(/```json/gi, '').replace(/```/g, '').trim();
    // Sometimes Gemini wraps in a json block or adds extra text. Try to extract just the curly braces.
    const startIdx = cleanJson.indexOf('{');
    const endIdx = cleanJson.lastIndexOf('}');
    if (startIdx >= 0 && endIdx >= 0) {
      cleanJson = cleanJson.substring(startIdx, endIdx + 1);
    }
    
    const parsedData = JSON.parse(cleanJson);

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error('OCR Error Details:', error);
    // Return the exact error message so the frontend can debug (e.g. PDF not supported inline, or password protected)
    return NextResponse.json({ error: error.message || 'Failed to process document' }, { status: 500 });
  }
}
