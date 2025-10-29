
import { GoogleGenAI, Type } from "@google/genai";
import type { VbaGenerationResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    sampleTitle: {
      type: Type.STRING,
      description: '生成されたサンプルデータの短いタイトル。例：「実行前」または「サンプルデータ」',
    },
    sampleData: {
      type: Type.ARRAY,
      description: 'スプレッドシートのセルを表す文字列の2D配列。最初の内部配列はヘッダーである必要があります。',
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
      },
    },
    vbaCode: {
      type: Type.STRING,
      description: '要求されたアクションを実行するための完全なVBAコード。',
    },
  },
  required: ['sampleTitle', 'sampleData', 'vbaCode'],
};

export const generateVba = async (prompt: string): Promise<VbaGenerationResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: `ユーザーの要望: "${prompt}"`,
      config: {
        systemInstruction: `あなたはVBAプログラムを作成するエキスパートです。ユーザーの要望に基づいて、以下のJSON形式で、サンプルのデータとそれに対応するVBAコードを生成してください。
- sampleTitle: サンプルデータの短いタイトル（例: 「実行前のデータ」）。
- sampleData: Excelシートのような単純な2次元配列で表現したデータ。最初の行はヘッダーにしてください。
- vbaCode: どのアプリケーション（例：Excel, Word, Outlook）で動作するかのコメントを含んだ、完全なVBAコード。`,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.3,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as VbaGenerationResult;
    return result;

  } catch (error) {
    console.error("Error generating VBA with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate VBA code. Gemini API error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating VBA code.");
  }
};
