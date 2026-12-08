import { integer, jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export type CaseCandidate = { slug: string; name: string; score: number };

export const cases = pgTable("cases", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  age: integer("age"),
  gender: text("gender"),
  complaints: text("complaints").notNull().default(""),
  symptoms: jsonb("symptoms").$type<string[]>().notNull().default([]),
  durationDays: integer("duration_days"),
  candidates: jsonb("candidates").$type<CaseCandidate[]>().notNull().default([]),
  chosenDiagnosis: text("chosen_diagnosis"),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type CaseRow = typeof cases.$inferSelect;
