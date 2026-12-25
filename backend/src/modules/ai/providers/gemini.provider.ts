import { GoogleGenAI } from '@google/genai';
import { env } from '../../../config/env.js';
import type { AIProvider, TutorRequest, TutorResponse } from '../ai.types.js';
import { buildTutorSystemPrompt } from '../tutor.prompt.js';

// The API key and model name are supplied by the operator through backend environment variables.
export class GeminiProvider implements AIProvider {
  readonly name = 'gemini';

  async generateTutorAnswer(request: TutorRequest, trustedContext: string[] = []): Promise<TutorResponse> {
    if (!env.GEMINI_API_KEY || !env.GEMINI_MODEL) {
      throw new Error('AI_PROVIDER_NOT_CONFIGURED');
    }

    const client = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
    const response = await client.models.generateContent({
      model: env.GEMINI_MODEL,
      contents: [{ role: 'user', parts: [{ text: request.message }] }],
      config: { systemInstruction: buildTutorSystemPrompt(request, trustedContext) }
    });

    const answer = response.text?.trim();
    if (!answer) throw new Error('AI_EMPTY_RESPONSE');

    return { answer, model: env.GEMINI_MODEL, grounded: trustedContext.length > 0 };
  }
}