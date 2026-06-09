import { NextResponse } from 'next/server';
import { model, callAIWithRetry } from '@/lib/ai/gemini';
import { SYSTEM_PROMPTS, ACTION_PROMPTS } from '@/lib/ai/roles';
import { z } from 'zod';

const generateSchema = z.object({
  projectId: z.string(),
  action: z.string(),
  context: z.string(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = generateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { action, context } = validation.data;
    
    const actionSpecificPrompt = ACTION_PROMPTS[action as keyof typeof ACTION_PROMPTS] || "";
    const systemPrompt = `${SYSTEM_PROMPTS.EDITOR}\n\nSpecific Task: ${actionSpecificPrompt}`;

    const prompt = `
      DOCUMENT CONTEXT:
      ---
      ${context}
      ---
      
      INSTRUCTIONS:
      Perform a deep analysis of the document before generating modifications.
      
      Return a JSON object with this EXACT structure:
      {
        "analysis": {
          "coreMessage": "Brief summary of what the document is trying to say",
          "audience": "Inferred target audience",
          "identifiedWeaknesses": ["Point 1", "Point 2", "Point 3"]
        },
        "modifications": [
          {
            "id": "unique_string_id",
            "title": "Action-oriented title",
            "reason": "Why this specific change helps, referencing the analysis",
            "beforeSnippet": "Exact text to match from document",
            "afterSnippet": "Improved text",
            "impactArea": "clarity",
            "riskLevel": "low"
          }
        ]
      }
      
      Requirements:
      1. 'modifications' must contain exactly 3 items.
      2. 'beforeSnippet' must be an exact match found in the text.
      3. The modifications should directly address the 'identifiedWeaknesses'.
    `;

    const result = await callAIWithRetry([systemPrompt, prompt]);
    const response = await result.response;
    const text = response.text();

    // Sanitize: Remove markdown code blocks if present
    const cleanedText = text.replace(/```json\n?|```/g, '').trim();

    try {
      const parsed = JSON.parse(cleanedText);
      
      // Handle both old (array) and new (object) formats for robustness
      const modifications = Array.isArray(parsed) ? parsed : parsed.modifications;
      const analysis = Array.isArray(parsed) ? null : parsed.analysis;

      return NextResponse.json({
        modifications,
        analysis 
      });
    } catch (parseError) {
      console.error('AI JSON Parse Error:', text);
      return NextResponse.json({ error: 'AI returned invalid JSON' }, { status: 500 });
    }
  } catch (error) {
    console.error('AI Generation Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}