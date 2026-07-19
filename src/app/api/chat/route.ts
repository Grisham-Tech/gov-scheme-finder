import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { supabase } from '@/lib/supabaseClient';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(request: Request) {
  try {
    const { message, history = [], language = 'English', image } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // 1. Fetch available schemes from the database to inject as context
    const { data: schemes, error } = await supabase.from('schemes').select('title, description, benefits, required_documents, apply_link');
    
    let contextPrompt = "You are a helpful Government Scheme Advisory Agent. Your goal is to help citizens find and understand government schemes. ";
    
    if (schemes && !error) {
      contextPrompt += "Here is the list of currently available schemes:\n";
      schemes.forEach(s => {
        contextPrompt += `- **${s.title}**: ${s.description}. Benefits: ${s.benefits}. Required Docs: ${s.required_documents.join(', ')}.\n`;
      });
    } else {
      contextPrompt += "However, there was an issue retrieving the local schemes from the database, so rely on your general knowledge.";
    }

    contextPrompt += `\nWhen answering the user, be concise, simple, and reference the above schemes where applicable. Format your responses clearly. IMPORTANT: You MUST strictly reply in the following language: ${language}.\n`;

    // 2. Initialize the Gemini model
    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

    // 3. Start a chat session with history (optional) and the system prompt injected in the first message
    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: contextPrompt }],
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am ready to assist citizens in finding the right government schemes." }],
        },
        // We filter out the first initial greeting message to prevent Gemini's alternating roles error (model -> model)
        ...history
          .filter((msg: any, index: number) => !(index === 0 && msg.role === 'model'))
          .map((msg: any) => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }],
          }))
      ],
    });

    let userMessageContent: any[] = [{ text: message }];

    if (image) {
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1];
      
      userMessageContent.push({
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      });
    }

    // 4. Send the user's message
    const result = await chat.sendMessage(userMessageContent);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text }, { status: 200 });

  } catch (err: any) {
    console.error('Chat API Error:', err);
    return NextResponse.json({ error: err.message || 'Failed to generate response' }, { status: 500 });
  }
}
