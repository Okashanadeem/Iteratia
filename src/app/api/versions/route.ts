import { NextResponse } from 'next/server';
import clientPromise from '@/lib/db/mongodb';
import { Version } from '@/types/version';
import { Project } from '@/types/project';
import { nanoid } from 'nanoid';
import { z } from 'zod';

const createCheckpointSchema = z.object({
  projectId: z.string(),
  content: z.string(),
  message: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = createCheckpointSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { projectId, content, message } = validation.data;
    const client = await clientPromise;
    const db = client.db('iterate');

    const version: Version = {
      id: nanoid(11),
      projectId,
      content,
      source: 'manual',
      message: message || 'Manual checkpoint',
      metadata: {
        wordCount: content.trim().split(/\s+/).length,
        charCount: content.length,
      },
      createdAt: new Date(),
    };

    await db.collection('versions').insertOne(version);

    // Update total versions count in project
    await db.collection<Project>('projects').updateOne(
      { id: projectId },
      { $inc: { 'metadata.totalVersions': 1 } }
    );

    return NextResponse.json({ version }, { status: 201 });
  } catch (error) {
    console.error('Create Checkpoint Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
