const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  try {
    const models = await genAI.getGenerativeModel({ model: "gemini-pro" }).apiKey; // Hack to get instance, or just use listModels on the class if available? 
    // Actually the SDK has a listModels method on the client usually? No, it's not directly exposed on the main class in all versions.
    // Let's try to just hit the REST API directly for listing models if the SDK doesn't make it obvious.
    
    // Easier way with fetch:
    const key = process.env.GEMINI_API_KEY;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
    const data = await response.json();
    
    console.log("Available Models:");
    if (data.models) {
        data.models.forEach(m => console.log(`- ${m.name}`));
    } else {
        console.log(data);
    }

  } catch (error) {
    console.error("Error listing models:", error);
  }
}

listModels();
