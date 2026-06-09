import { getDb } from "../api/queries/connection";
import { contacts, tasks } from "./schema";

async function seed() {
  const db = getDb();

  // Seed the 12 Anytime Fitness gyms Chris already emailed
  const gymLeads = [
    { name: "Anytime Fitness Chullora", suburb: "Chullora", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Chester Hill", suburb: "Chester Hill", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Bass Hill", suburb: "Bass Hill", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Bankstown", suburb: "Bankstown", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Auburn", suburb: "Auburn", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Campbelltown West", suburb: "Campbelltown West", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Campbelltown", suburb: "Campbelltown", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Minto", suburb: "Minto", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Rosemeadow", suburb: "Rosemeadow", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Mount Annan", suburb: "Mount Annan", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Camden", suburb: "Camden", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
    { name: "Anytime Fitness Narellan", suburb: "Narellan", type: "commercial" as const, industry: "Gym", source: "Cold email", status: "contacted" as const },
  ];

  // Insert in order
  for (const gym of gymLeads) {
    await db.insert(contacts).values({
      name: gym.name,
      type: gym.type,
      suburb: gym.suburb,
      industry: gym.industry,
      source: gym.source,
      status: gym.status,
      notes: `Emailed ${gym.name} on 3 June 2026 with the gym-specific cold email. Waiting for response.`,
    });
  }

  // Add follow-up tasks for each (4 weeks later = 1 July 2026)
  const fourWeeksLater = "2026-07-01";
  const followUpTasks = [
    { desc: "In-person follow-up: Anytime Fitness Chullora", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Chester Hill", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Bass Hill", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Bankstown", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Auburn", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Campbelltown West", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Campbelltown", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Minto", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Rosemeadow", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Mount Annan", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Camden", due: fourWeeksLater },
    { desc: "In-person follow-up: Anytime Fitness Narellan", due: fourWeeksLater },
  ];

  for (const task of followUpTasks) {
    await db.insert(tasks).values({
      description: task.desc,
      dueDate: new Date(task.due),
      status: "pending",
    });
  }

  console.log(`Seeded ${gymLeads.length} gym leads and ${followUpTasks.length} follow-up tasks.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
