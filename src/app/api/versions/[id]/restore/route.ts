import { NextResponse } from 'next/server';
import clientPromise from '@/lib/db/mongodb';
import { Version } from '@/types/version';
import { Project } from '@/types/project';
import { nanoid } from 'nanoid';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const client = await clientPromise;
    const db = client.db('iterate');

    // 1. Fetch the version to restore
    const versionToRestore = await db.collection<Version>('versions').findOne({ id });

    if (!versionToRestore) {
      return NextResponse.json({ error: 'Version not found' }, { status: 404 });
    }

    // 2. Create a new "restore" checkpoint
    const newVersion: Version = {
      id: nanoid(11),
      projectId: versionToRestore.projectId,
      content: versionToRestore.content,
      source: 'restore',
      message: `Restored from version: ${versionToRestore.id} (${new Date(versionToRestore.createdAt).toLocaleString()})`,
      metadata: {
        wordCount: versionToRestore.metadata.wordCount,
        charCount: versionToRestore.metadata.charCount,
      },
      createdAt: new Date(),
    };

    await db.collection('versions').insertOne(newVersion);

    // 3. Update the project with the restored content
    await db.collection<Project>('projects').updateOne(
      { id: versionToRestore.projectId },
      { 
        $set: { 
          currentContent: versionToRestore.content,
          currentVersionId: newVersion.id,
          updatedAt: new Date(),
          'metadata.wordCount': newVersion.metadata.wordCount,
        },
        $inc: { 'metadata.totalVersions': 1 }
      }
    );

    return NextResponse.json({ 
      success: true, 
      content: newVersion.content,
      versionId: newVersion.id 
    });
  } catch (error) {
    console.error('Restore Version Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
