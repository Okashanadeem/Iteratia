import { NextResponse } from 'next/server';
import clientPromise from '@/lib/db/mongodb';
import { Project } from '@/types/project';
import { z } from 'zod';
import { nanoid } from 'nanoid';

const createProjectSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  content: z.string().optional(),
});

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('iterate');
    // Using { $or: [{ deletedAt: null }, { deletedAt: { $exists: false } }] } to be safe
    const projects = await db.collection<Project>('projects')
      .find({ 
        $or: [
            { deletedAt: null },
            { deletedAt: { $exists: false } }
        ]
      })
      .sort({ updatedAt: -1 })
      .toArray();
    
    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = createProjectSchema.safeParse(body);
    
    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { title, description, content } = validation.data;
    const client = await clientPromise;
    const db = client.db('iterate');

    const newProject: Project = {
      id: nanoid(11),
      title,
      description,
      currentContent: content || '',
      settings: {
        autoSave: true,
        saveInterval: 3,
      },
      metadata: {
        wordCount: content ? content.trim().split(/\s+/).length : 0,
        totalVersions: 0,
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    };

    await db.collection('projects').insertOne(newProject);

    return NextResponse.json({ project: newProject }, { status: 201 });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
