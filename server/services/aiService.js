import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const generateSummary = async (data) => {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: `
You are a software engineer.

Analyze this project:
Name: ${data.name}
Description: ${data.description}
Tech Stack: ${data.techStack.join(", ")}

Give:
1. Summary
2. Features
3. Explanation
`
          }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {
    console.error("AI ERROR:", error.response?.data || error.message);
    throw new Error("AI generation failed");
  }
};