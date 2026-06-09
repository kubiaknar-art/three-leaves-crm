import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  bigint,
  decimal,
  date,
} from "drizzle-orm/mysql-core";

// ─── USERS (existing auth table) ───
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().notNull().$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// ─── CONTACTS ───
export const contacts = mysqlTable("contacts", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 50 }),
  type: mysqlEnum("type", ["residential", "commercial"]).notNull(),
  status: mysqlEnum("status", [
    "new",
    "contacted",
    "quoted",
    "negotiating",
    "won",
    "lost",
    "on_hold",
  ]).default("new").notNull(),
  suburb: varchar("suburb", { length: 100 }),
  address: text("address"),
  businessName: varchar("business_name", { length: 255 }),
  industry: varchar("industry", { length: 100 }),
  source: varchar("source", { length: 100 }),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Contact = typeof contacts.$inferSelect;
export type InsertContact = typeof contacts.$inferInsert;

// ─── QUOTES ───
export const quotes = mysqlTable("quotes", {
  id: serial("id").primaryKey(),
  contactId: bigint("contact_id", { mode: "number", unsigned: true }).notNull(),
  serviceType: varchar("service_type", { length: 100 }).notNull(),
  frequency: varchar("frequency", { length: 50 }),
  squareMeters: int("square_meters"),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }),
  estimatedHours: int("estimated_hours"),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }),
  status: mysqlEnum("status", ["draft", "sent", "accepted", "rejected", "expired"]).default("draft").notNull(),
  notes: text("notes"),
  validUntil: date("valid_until"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Quote = typeof quotes.$inferSelect;
export type InsertQuote = typeof quotes.$inferInsert;

// ─── JOBS ───
export const jobs = mysqlTable("jobs", {
  id: serial("id").primaryKey(),
  contactId: bigint("contact_id", { mode: "number", unsigned: true }).notNull(),
  quoteId: bigint("quote_id", { mode: "number", unsigned: true }),
  scheduledDate: date("scheduled_date").notNull(),
  status: mysqlEnum("status", ["scheduled", "in_progress", "completed", "cancelled", "no_show"]).default("scheduled").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Job = typeof jobs.$inferSelect;
export type InsertJob = typeof jobs.$inferInsert;

// ─── ACTIVITIES ───
export const activities = mysqlTable("activities", {
  id: serial("id").primaryKey(),
  contactId: bigint("contact_id", { mode: "number", unsigned: true }).notNull(),
  type: mysqlEnum("type", ["call", "email", "visit", "sms", "note", "quote_sent", "quote_accepted", "quote_rejected"]).notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = typeof activities.$inferInsert;

// ─── TASKS ───
export const tasks = mysqlTable("tasks", {
  id: serial("id").primaryKey(),
  contactId: bigint("contact_id", { mode: "number", unsigned: true }),
  description: varchar("description", { length: 500 }).notNull(),
  dueDate: date("due_date").notNull(),
  status: mysqlEnum("status", ["pending", "completed"]).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date()),
});

export type Task = typeof tasks.$inferSelect;
export type InsertTask = typeof tasks.$inferInsert;
