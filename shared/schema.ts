import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const tarotReadings = pgTable("tarot_readings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: text("session_id").notNull(),
  cardIds: text("card_ids").notNull(),
  cardNames: text("card_names").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertTarotReadingSchema = createInsertSchema(tarotReadings).omit({
  id: true,
  timestamp: true,
});

export type InsertTarotReading = z.infer<typeof insertTarotReadingSchema>;
export type TarotReading = typeof tarotReadings.$inferSelect;

export interface TarotCard {
  id: number;
  name: string;
  meaning: string;
  image: string;
}

export interface ReadingResponse {
  id: string;
  selectedCards: TarotCard[];
  shuffledCards: TarotCard[];
  timestamp: Date;
}
