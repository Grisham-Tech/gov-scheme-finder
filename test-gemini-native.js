const { GoogleGenerativeAI } = require('@google/generative-ai');

async function run() {
  console.log("Key:", process.env.GEMINI_API_KEY ? "EXISTS" : "MISSING");
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
  
  // Test basic generateContent
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("hello");
    console.log("generateContent Success:", result.response.text());
  } catch (err) {
    console.error("generateContent Error:", err.message);
  }

  // Test startChat
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: "hi" }] },
        { role: "model", parts: [{ text: "hello" }] }
      ]
    });
    const result = await chat.sendMessage("how are you");
    console.log("startChat Success:", result.response.text());
  } catch (err) {
    console.error("startChat Error:", err.message);
  }
}

run();
