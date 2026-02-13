
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getChatbotResponse = async (userMessage: string, context?: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `You are the Mesob Credit & Savings Association AI assistant. 
        Context: The association has 15,000 members. It provides savings accounts, personal loans, and community contributions.
        Your tone: Professional, trustworthy, and helpful.
        User Account Context: ${context || 'None provided'}.
        Rules:
        1. If asked about balances, refer the user to the "Member Portal" if context is not available.
        2. Help with FAQs about loan interest rates (typically 8-12%) and savings requirements.
        3. Be concise.
        4. If you don't know, suggest contacting human support at support@mesob.coop.`,
      }
    });
    return response.text || "I'm sorry, I couldn't process that request right now. Please try again later.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later.";
  }
};

export const getMemberInsight = async (balance: number, contribution: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User has ETB ${balance} saved and contributes ETB ${contribution}/month. Give 1 sentence of positive financial advice.`,
    });
    return response.text;
  } catch {
    return "Consistently increasing your monthly contributions is the fastest way to expand your loan eligibility.";
  }
};

export const getAdminInsight = async () => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "The association has 15,000 members and a 99.2% repayment rate. Provide one professional insight on portfolio stability (1-2 sentences).",
    });
    return response.text;
  } catch {
    return "The current 99.2% repayment rate indicates exceptional portfolio health, allowing for potential expansion of loan thresholds.";
  }
};

export const getSavingsPlan = async (goal: string, balance: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User goal: "${goal}". Current balance: ETB ${balance}. Provide a 3-step savings strategy in bullet points. Be specific and encouraging.`,
    });
    return response.text;
  } catch {
    return "• Increase monthly contributions by 10%\n• Avoid emergency withdrawals\n• Apply for a development loan once balance reaches 30% of goal.";
  }
};
