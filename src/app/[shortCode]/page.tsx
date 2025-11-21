import { notFound, redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { urls } from '@/db/schema';
import { eq, sql } from 'drizzle-orm';

interface PageProps {
    params: Promise<{ shortCode: string }>;
}

export default async function RedirectPage({ params }: PageProps) {
    const { shortCode } = await params;

    const [url] = await db
        .select()
        .from(urls)
        .where(eq(urls.shortCode, shortCode))
        .limit(1);

    if (!url) {
        notFound();
    }

    // Increment clicks asynchronously (fire and forget-ish, but we await to be safe in serverless)
    await db
        .update(urls)
        .set({ clicks: sql`${urls.clicks} + 1` })
        .where(eq(urls.id, url.id));

    redirect(url.originalUrl);
}
