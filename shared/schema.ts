import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const searchLogs = pgTable("search_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  district: text("district").notNull(),
  dong: text("dong"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const cafeSubmissions = pgTable("cafe_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  cafeName: text("cafe_name").notNull(),
  cafeLocation: text("cafe_location").notNull(),
  submitterName: text("submitter_name").notNull(),
  phoneNumber: text("phone_number").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const businessApplications = pgTable("business_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  representativeName: text("representative_name").notNull(),
  cafeAddress: text("cafe_address").notNull(),
  seatCapacity: integer("seat_capacity").notNull(),
  hasOutlet: boolean("has_outlet").notNull(),
  phoneNumber: text("phone_number").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const adApplications = pgTable("ad_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  representativeName: text("representative_name").notNull(),
  phoneNumber: text("phone_number").notNull(),
  email: text("email").notNull(),
  adType: text("ad_type").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSearchLogSchema = createInsertSchema(searchLogs).omit({
  id: true,
  createdAt: true,
});

export const insertCafeSubmissionSchema = createInsertSchema(cafeSubmissions).omit({
  id: true,
  createdAt: true,
});

export const insertBusinessApplicationSchema = createInsertSchema(businessApplications).omit({
  id: true,
  createdAt: true,
});

export const insertAdApplicationSchema = createInsertSchema(adApplications).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertSearchLog = z.infer<typeof insertSearchLogSchema>;
export type SearchLog = typeof searchLogs.$inferSelect;

export type InsertCafeSubmission = z.infer<typeof insertCafeSubmissionSchema>;
export type CafeSubmission = typeof cafeSubmissions.$inferSelect;

export type InsertBusinessApplication = z.infer<typeof insertBusinessApplicationSchema>;
export type BusinessApplication = typeof businessApplications.$inferSelect;

export type InsertAdApplication = z.infer<typeof insertAdApplicationSchema>;
export type AdApplication = typeof adApplications.$inferSelect;
