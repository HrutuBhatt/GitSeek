import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * AI Service for summarizing repositories
 */
class AIService {
  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      this.genAI = new GoogleGenerativeAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    }
  }

  /**
   * Summarize a repository based on its README and metadata
   */
  async explainRepo(repoData) {
    if (!this.genAI) {
      throw new Error("GEMINI_API_KEY is not set in your .env file.");
    }

    const prompt = `
      You are an expert software engineer explaining a GitHub repository to a developer.
      Repository Name: ${repoData.full_name}
      Description: ${repoData.description}
      Primary Language: ${repoData.language}
      Topics: ${repoData.topics?.join(', ') || 'N/A'}

      README content snippet:
      ${repoData.readme.substring(0, 5000)} 

      Please provide:
      1. A concise 1-2 sentence overview of what this project does.
      2. Key features (bullet points).
      3. Who is this for?
      4. Tech stack highlights.
      
      Format the output nicely for a CLI terminal using plain text and bullet points.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = result.response;
      return response.text();
    } catch (error) {
      throw new Error(`AI Generation Error: ${error.message}`);
    }
  }
}

export default new AIService();
