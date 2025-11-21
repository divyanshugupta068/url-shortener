import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { urls } from '@/db/schema';
import { nanoid } from 'nanoid';

export async function POST(request: Request) {
    try {
        const { url } = await request.json();

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        // Basic URL validation
        try {
            new URL(url);
        } catch {
            return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
        }

        const shortCode = nanoid(6);

        const [newUrl] = await db.insert(urls).values({
            originalUrl: url,
            shortCode,
        }).returning();

        return NextResponse.json(newUrl);
    } catch (error) {
        console.error('Error creating short URL:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
