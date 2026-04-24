import { db } from "./index";
import { tasks } from "./schema";
import { eq } from "drizzle-orm";

export async function getTasks() {
  return db.select().from(tasks);
}

export async function createTask(title: string) {
  return db.insert(tasks).values({ title }).returning();
}

export async function deleteTask(id: number) {
  return db.delete(tasks).where(eq(tasks.id, id));
}