"use server";

import { revalidatePath } from "next/cache";
import { createTask, deleteTask } from "@/db/queries";

export async function addTask(formData: FormData) {
  const title = String(formData.get("title") || "").trim();

  if (!title) return;

  await createTask(title);
  revalidatePath("/");
}

export async function removeTask(id: number) {
  await deleteTask(id);
  revalidatePath("/");
}