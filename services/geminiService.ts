
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMotivationalQuote = async (days: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `我想为戒烟 ${days} 天的人提供一句非常简短且有深意的中文鼓励语。
      语气要平和、宁静、充满力量，不要说教。
      请以JSON格式返回：{"text": "鼓励语内容", "author": "作者或‘ZenQuit’"}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            author: { type: Type.STRING },
          },
          required: ["text", "author"],
        },
      },
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Failed to fetch quote:", error);
    return {
      text: "每一秒的坚持，都是对生命的重新定义。",
      author: "ZenQuit"
    };
  }
};
