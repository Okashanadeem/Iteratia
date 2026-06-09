import { NextResponse } from 'next/server';
import clientPromise from '@/lib/db/mongodb';
import { Project } from '@/types/project';
import { z } from 'zod';

const updateProjectSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
  content: z.string().optional(),
  settings: z.object({
    autoSave: z.boolean().optional(),
    saveInterval: z.number().optional(),
    defaultAIAction: z.string().nullable().optional(),
  }).optional(),
});

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const client = await clientPromise;
    const db = client.db('iterate');
    const project = await db.collection<Project>('projects').findOne({ id, deletedAt: null });

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const validation = updateProjectSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const updates = validation.data;
    const client = await clientPromise;
    const db = client.db('iterate');

    // Build update object
    const updateFields: any = {
      updatedAt: new Date(),
    };

    if (updates.title) updateFields.title = updates.title;
    if (updates.description) updateFields.description = updates.description;
    if (updates.content !== undefined) {
        updateFields.currentContent = updates.content;
        updateFields['metadata.wordCount'] = updates.content ? updates.content.trim().split(/\s+/).length : 0;
    }
    
    // Handle nested settings updates carefully
    if (updates.settings) {
        if (updates.settings.autoSave !== undefined) updateFields['settings.autoSave'] = updates.settings.autoSave;
        if (updates.settings.saveInterval !== undefined) updateFields['settings.saveInterval'] = updates.settings.saveInterval;
        if (updates.settings.defaultAIAction !== undefined) updateFields['settings.defaultAIAction'] = updates.settings.defaultAIAction;
    }

    const result = await db.collection<Project>('projects').findOneAndUpdate(
      { id, deletedAt: null },
      { $set: updateFields },
      { returnDocument: 'after' }
    );

    if (!result) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ project: result });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const client = await clientPromise;
    const db = client.db('iterate');

    const result = await db.collection<Project>('projects').updateOne(
      { id, deletedAt: null },
      { 
        $set: { 
          deletedAt: new Date(),
          updatedAt: new Date() 
        } 
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedAt: new Date() });
  } catch (error) {
    console.error('Database Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
