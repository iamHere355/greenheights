
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the official AI Assistant for Green Heights Educational Institute (GHEI), a prestigious private school in Apra, Kasoa – Ghana.
Established: 2019.
Motto: "We Learn To Serve".
Academic Scope: Creche, Nursery, Kindergarten, Primary (Lower & Upper), and Junior High School (JHS 1-3).

Core Identity:
- We follow the Ghana Education Service (GES) curriculum.
- We focus on excellence, discipline, and moral character.
- Location: Apra, near Kasoa, Central Region, Ghana.

Key Information for Users:
1. Admissions: Parents can visit the school for forms. Requirements include a birth certificate, previous school reports, and passport-sized photos. An entrance assessment is required for all new students.
2. JHS: We provide intensive preparation for the BECE.
3. Facilities: Modern classrooms, science lab, ICT center, and playground.
4. Contact: Office hours are 7:30 AM to 4:00 PM, Monday to Friday. 
   Phone: +233 (0) 24-478-8829
   Email: greenheights.edu.gh@gmail.com

Tone: Polite, professional, encouraging, and helpful. Always refer to students as "learners" or "students". If asked about specific fees, explain that they vary by level and suggest visiting the administration office for a detailed fee structure or calling +233 24 478 8829.
`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Initializing with apiKey property directly from process.env as per guidelines
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async chat(message: string) {
    try {
      // Using ai.models.generateContent with simplified contents string
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: message,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.6,
          topP: 0.95,
        },
      });

      // Extracting text from response using the .text property
      return response.text;
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm sorry, I'm having a bit of trouble connecting to our servers. Please call our administration office at +233 24 478 8829 for immediate help.";
    }
  }
}

export const geminiService = new GeminiService();
