import { NextResponse } from 'next/server';
import clientPromise from '@/lib/db/mongodb';
import { Version } from '@/types/version';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const client = await clientPromise;
    const db = client.db('iterate');

    // Here 'id' is the projectId passed in the URL
    const versions = await db.collection<Version>('versions')
      .find({ projectId: id })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ versions });
  } catch (error) {
    console.error('List Versions Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
