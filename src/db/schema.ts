import { pgTable, serial, text, timestamp, integer } from 'drizzle-orm/pg-core';

export const urls = pgTable('urls', {
    id: serial('id').primaryKey(),
    originalUrl: text('original_url').notNull(),
    shortCode: text('short_code').notNull().unique(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    clicks: integer('clicks').default(0).notNull(),
});

export type Url = typeof urls.$inferSelect;
export type NewUrl = typeof urls.$inferInsert;
