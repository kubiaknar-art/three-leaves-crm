import { z } from "zod";
import { eq, desc, count } from "drizzle-orm";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { contacts, quotes, activities, tasks } from "@db/schema";

export const crmRouter = createRouter({
  // ─── CONTACTS ───
  contact: createRouter({
    list: publicQuery
      .input(z.object({
        search: z.string().optional(),
        type: z.enum(["residential", "commercial"]).optional(),
        status: z.string().optional(),
      }).optional())
      .query(async () => {
        const db = getDb();
        return db.select().from(contacts).orderBy(desc(contacts.createdAt));
      }),

    get: publicQuery
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const db = getDb();
        const [contact] = await db.select().from(contacts).where(eq(contacts.id, input.id));
        return contact ?? null;
      }),

    create: publicQuery
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email().optional().or(z.literal("")),
        phone: z.string().optional(),
        type: z.enum(["residential", "commercial"]),
        status: z.string().default("new"),
        suburb: z.string().optional(),
        address: z.string().optional(),
        businessName: z.string().optional(),
        industry: z.string().optional(),
        source: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const [result] = await db.insert(contacts).values({
          name: input.name,
          email: input.email || null,
          phone: input.phone || null,
          type: input.type,
          status: input.status as "new" | "contacted" | "quoted" | "negotiating" | "won" | "lost" | "on_hold",
          suburb: input.suburb || null,
          address: input.address || null,
          businessName: input.businessName || null,
          industry: input.industry || null,
          source: input.source || null,
          notes: input.notes || null,
        });
        return { id: Number(result.insertId) };
      }),

    update: publicQuery
      .input(z.object({
        id: z.number(),
        name: z.string().min(1).optional(),
        email: z.string().optional(),
        phone: z.string().optional(),
        type: z.enum(["residential", "commercial"]).optional(),
        status: z.string().optional(),
        suburb: z.string().optional(),
        address: z.string().optional(),
        businessName: z.string().optional(),
        industry: z.string().optional(),
        source: z.string().optional(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const { id, ...data } = input;
        const updateData: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(data)) {
          if (value !== undefined) updateData[key] = value;
        }
        if (Object.keys(updateData).length > 0) {
          await db.update(contacts).set(updateData as any).where(eq(contacts.id, id));
        }
        return { success: true };
      }),

    delete: publicQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.delete(contacts).where(eq(contacts.id, input.id));
        return { success: true };
      }),
  }),

  // ─── QUOTES ───
  quote: createRouter({
    list: publicQuery
      .input(z.object({ contactId: z.number() }).optional())
      .query(async ({ input }) => {
        const db = getDb();
        if (input?.contactId) {
          return db.select().from(quotes).where(eq(quotes.contactId, input.contactId)).orderBy(desc(quotes.createdAt));
        }
        return db.select().from(quotes).orderBy(desc(quotes.createdAt));
      }),

    create: publicQuery
      .input(z.object({
        contactId: z.number(),
        serviceType: z.string(),
        frequency: z.string().optional(),
        squareMeters: z.number().optional(),
        hourlyRate: z.number().optional(),
        estimatedHours: z.number().optional(),
        totalAmount: z.number().optional(),
        notes: z.string().optional(),
        validUntil: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const [result] = await db.insert(quotes).values({
          contactId: input.contactId,
          serviceType: input.serviceType,
          frequency: input.frequency || null,
          squareMeters: input.squareMeters || null,
          hourlyRate: input.hourlyRate ? String(input.hourlyRate) : null,
          estimatedHours: input.estimatedHours || null,
          totalAmount: input.totalAmount ? String(input.totalAmount) : null,
          notes: input.notes || null,
          validUntil: input.validUntil ? new Date(input.validUntil) : null,
        } as any);
        return { id: Number(result.insertId) };
      }),

    updateStatus: publicQuery
      .input(z.object({ id: z.number(), status: z.enum(["draft", "sent", "accepted", "rejected", "expired"]) }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.update(quotes).set({ status: input.status }).where(eq(quotes.id, input.id));
        return { success: true };
      }),
  }),

  // ─── ACTIVITIES ───
  activity: createRouter({
    list: publicQuery
      .input(z.object({ contactId: z.number() }))
      .query(async ({ input }) => {
        const db = getDb();
        return db.select().from(activities)
          .where(eq(activities.contactId, input.contactId))
          .orderBy(desc(activities.createdAt));
      }),

    create: publicQuery
      .input(z.object({
        contactId: z.number(),
        type: z.enum(["call", "email", "visit", "sms", "note", "quote_sent", "quote_accepted", "quote_rejected"]),
        content: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const [result] = await db.insert(activities).values(input);
        return { id: Number(result.insertId) };
      }),
  }),

  // ─── TASKS ───
  task: createRouter({
    list: publicQuery
      .query(async () => {
        const db = getDb();
        return db.select().from(tasks).orderBy(tasks.dueDate);
      }),

    create: publicQuery
      .input(z.object({
        contactId: z.number().optional(),
        description: z.string().min(1),
        dueDate: z.string(),
      }))
      .mutation(async ({ input }) => {
        const db = getDb();
        const [result] = await db.insert(tasks).values({
          contactId: input.contactId || null,
          description: input.description,
          dueDate: new Date(input.dueDate),
        } as any);
        return { id: Number(result.insertId) };
      }),

    complete: publicQuery
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const db = getDb();
        await db.update(tasks).set({ status: "completed" }).where(eq(tasks.id, input.id));
        return { success: true };
      }),
  }),

  // ─── DASHBOARD ───
  dashboard: createRouter({
    stats: publicQuery.query(async () => {
      const db = getDb();
      
      const [contactCount] = await db.select({ count: count() }).from(contacts);
      const [quoteCount] = await db.select({ count: count() }).from(quotes);
      const [taskCount] = await db.select({ count: count() }).from(tasks).where(eq(tasks.status, "pending"));
      const [wonCount] = await db.select({ count: count() }).from(contacts).where(eq(contacts.status, "won"));
      
      // Revenue calculation from won quotes
      const wonQuotes = await db.select().from(quotes).where(eq(quotes.status, "accepted"));
      const totalRevenue = wonQuotes.reduce((sum, q) => sum + Number(q.totalAmount || 0), 0);
      
      const recentContacts = await db.select().from(contacts).orderBy(desc(contacts.createdAt)).limit(5);
      const pendingTasks = await db.select().from(tasks)
        .where(eq(tasks.status, "pending"))
        .orderBy(tasks.dueDate)
        .limit(5);

      // Pipeline breakdown
      const pipeline = await db.select({ status: contacts.status, count: count() }).from(contacts).groupBy(contacts.status);

      return {
        totalContacts: contactCount.count,
        totalQuotes: quoteCount.count,
        pendingTasks: taskCount.count,
        wonDeals: wonCount.count,
        totalRevenue,
        recentContacts,
        pendingTasksList: pendingTasks,
        pipeline,
      };
    }),
  }),
});
