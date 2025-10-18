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

export const pixTransactions = pgTable("pix_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pushinPayId: text("pushin_pay_id").notNull().unique(),
  sessionId: text("session_id").notNull(),
  value: integer("value").notNull(),
  status: text("status").notNull(),
  qrCode: text("qr_code").notNull(),
  qrCodeBase64: text("qr_code_base64").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  paidAt: timestamp("paid_at"),
});

export const insertPixTransactionSchema = createInsertSchema(pixTransactions).omit({
  id: true,
  createdAt: true,
});

export type InsertPixTransaction = z.infer<typeof insertPixTransactionSchema>;
export type PixTransaction = typeof pixTransactions.$inferSelect;
