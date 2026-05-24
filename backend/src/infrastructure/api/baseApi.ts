import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY || "",
});


export const api = async (schema: any, systemInstruction: string, userInput: string)=>{
    
    try{
        const response = await genAI.models.generateContent({
            model: "gemini-2.5-flash",
            contents: userInput,
            config:{
                systemInstruction: systemInstruction,
                responseMimeType: "application/json",
                responseSchema: schema,
                temperature: 0.1
            }
        })
    }

}