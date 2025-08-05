import { GoogleGenerativeAI } from "@google/generative-ai";

// Get API key from environment or use a placeholder
const API_KEY = process.env.GEMINI_API_KEY || "YOUR_API_KEY_HERE";

// Only initialize if API key is available
let genAI = null;
if (API_KEY && API_KEY !== "YOUR_API_KEY_HERE") {
  genAI = new GoogleGenerativeAI(API_KEY);
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "GENERATE_HINT") {
    console.log("DSA Hint Bot - Received request:", request);

    // Handle the async operation properly
    (async () => {
      try {
        // Check if API key is configured
        if (!genAI) {
          console.error("DSA Hint Bot - API key not configured");
          sendResponse({
            hint: "API key not configured. Please set your Gemini API key in the extension settings.",
            error: true
          });
          return;
        }

        console.log("DSA Hint Bot - Creating model...");
        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash",
          systemInstruction:
            "You are a DSA assistant. Your job is to provide concise, conceptual hints for competitive programming problems without giving away the direct answer. Focus on the core idea or algorithm to consider. Keep hints under 100 words and focus on the key insight needed.",
        });

        const prompt = `Provide a hint for the following DSA problem: ${request.problemStatement}`;
        console.log("DSA Hint Bot - Sending prompt:", prompt.substring(0, 100) + "...");

        const result = await model.generateContent(prompt);
        console.log("DSA Hint Bot - Received result:", result);

        const response = result.response;
        const text = response.text();
        console.log("DSA Hint Bot - Generated hint:", text.substring(0, 100) + "...");

        sendResponse({ hint: text });
      } catch (error) {
        console.error("DSA Hint Bot - Hint generation error:", error);
        console.error("DSA Hint Bot - Error details:", {
          message: error.message,
          stack: error.stack,
          name: error.name
        });
        sendResponse({
          hint: `An error occurred while generating the hint: ${error.message}. Please check your API key and try again.`,
          error: true
        });
      }
    })();

    // Return true to indicate async response
    return true;
  }
  // Handle test cases generation request
  if (request.type === "GENERATE_TEST_CASES") {
    console.log("DSA Hint Bot - Received test cases request:", request);

    (async () => {
      try {
        if (!genAI) {
          sendResponse({ error: true, testcases: "API key not configured. Please set your GEMINI_API_KEY." });
          return;
        }

        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash",
          systemInstruction:
            "You are a DSA assistant. Your job is to generate diverse and edge test cases for competitive programming problems. Only output the test cases in plain text, no explanations or extra text just bullets points The length of each test cases should be 8 to 12 in size.",
        });

        const prompt = `Given the following problem statement, generate 5 diverse and edge test cases in the correct input format. Only output the test cases, nothing else, in plain text.\n\n${request.problemStatement}`;
        console.log("DSA Hint Bot - Sending test cases prompt:", prompt.substring(0, 100) + "...");

        const result = await model.generateContent(prompt);
        const responseText = result?.response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

        sendResponse({ testcases: responseText });
      } catch (error) {
        console.error("DSA Hint Bot - Error generating test cases:", error);
        sendResponse({ error: true, testcases: error.message });
      }
    })();

    return true;
  }
  // ...existing code...
});