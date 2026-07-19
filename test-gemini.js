const { GoogleGenerativeAI } = require('@google/generative-ai');

async function run() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'no-key');
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  try {
    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: "Context" }],
        },
        {
          role: "model",
          parts: [{ text: "Understood." }],
        },
      ],
    });

    const result = await chat.sendMessage("hello");
    const response = await result.response;
    console.log(response.text());
  } catch (err) {
    console.error(err.message);
  }
}

run();
