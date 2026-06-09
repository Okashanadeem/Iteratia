import { NextResponse } from 'next/server';
import { model, callAIWithRetry } from '@/lib/ai/gemini';
import { SYSTEM_PROMPTS } from '@/lib/ai/roles';
import clientPromise from '@/lib/db/mongodb';
import { Project } from '@/types/project';
import { Version } from '@/types/version';
import { nanoid } from 'nanoid';
import { z } from 'zod';

const mergeSchema = z.object({
  projectId: z.string(),
  originalContent: z.string(),
  modifications: z.array(z.object({
    title: z.string(),
    beforeSnippet: z.string(),
    afterSnippet: z.string(),
  })),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = mergeSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { projectId, originalContent, modifications } = validation.data;

    const prompt = `
      ORIGINAL DOCUMENT:
      ---
      ${originalContent}
      ---
      
      APPROVED MODIFICATIONS:
      ${modifications.map((m, i) => `${i+1}. ${m.title}: REPLACE "${m.beforeSnippet}" WITH "${m.afterSnippet}"`).join('\n')}
      
      Produce the final merged document text. Return ONLY the text.
    `;

    // 1. Call AI Merger
    const result = await callAIWithRetry([SYSTEM_PROMPTS.MERGER, prompt]);
    const response = await result.response;
    let mergedContent = response.text().trim();

    // Safety: Cleanup markdown blocks if present
    mergedContent = mergedContent.replace(/^```(markdown|text)?|```$/g, '').trim();

    // Safety: Check if AI returned JSON by mistake and extract the value
    if (mergedContent.startsWith('{') && mergedContent.endsWith('}')) {
      try {
        const parsed = JSON.parse(mergedContent);
        // Look for common keys if AI hallucinated a schema
        mergedContent = parsed.merged_document || parsed.document || parsed.text || parsed.content || mergedContent;
      } catch (e) {
        // Not valid JSON, assume it's just text starting with {
        console.warn('Merge output started with { but wasn\'t valid JSON', e);
      }
    }

    const client = await clientPromise;
    const db = client.db('iterate');

    // 2. Create Version Checkpoint
    const version: Version = {
      id: nanoid(11),
      projectId,
      content: mergedContent,
      source: 'ai-merge',
      message: `Applied ${modifications.length} modifications: ${modifications.map(m => m.title).join(', ')}`,
      metadata: {
        wordCount: mergedContent.trim().split(/\s+/).length,
        charCount: mergedContent.length,
        modificationsApplied: modifications.length,
      },
      createdAt: new Date(),
    };

    await db.collection('versions').insertOne(version);

    // 3. Update Project
    await db.collection<Project>('projects').updateOne(
      { id: projectId },
      {
        $set: { 
          currentContent: mergedContent,
          currentVersionId: version.id,
          updatedAt: new Date(),
          'metadata.wordCount': version.metadata.wordCount,
        },
        $inc: { 'metadata.totalVersions': 1 }
      }
    );

    return NextResponse.json({ mergedContent, versionId: version.id });
  } catch (error) {
    console.error('AI Merge Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
