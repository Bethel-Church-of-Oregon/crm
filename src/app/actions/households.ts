"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { households } from "@/db/schema";
import { requireSession } from "@/lib/session";

function emptyToNull(value: FormDataEntryValue | null) {
  const text = String(value ?? "").trim();
  return text.length ? text : null;
}

function householdValues(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) {
    throw new Error("Household name is required");
  }

  return {
    name,
    addressLine1: emptyToNull(formData.get("addressLine1")),
    addressLine2: emptyToNull(formData.get("addressLine2")),
    city: emptyToNull(formData.get("city")),
    state: emptyToNull(formData.get("state")),
    postalCode: emptyToNull(formData.get("postalCode")),
    homePhone: emptyToNull(formData.get("homePhone")),
    updatedAt: new Date(),
  };
}

export async function createHousehold(formData: FormData) {
  await requireSession();
  const [created] = await db
    .insert(households)
    .values(householdValues(formData))
    .returning({ id: households.id });

  revalidatePath("/households");
  revalidatePath("/people");
  redirect(`/households/${created.id}`);
}

export async function updateHousehold(id: string, formData: FormData) {
  await requireSession();
  await db.update(households).set(householdValues(formData)).where(eq(households.id, id));

  revalidatePath("/households");
  revalidatePath(`/households/${id}`);
  revalidatePath("/people");
  redirect(`/households/${id}`);
}

export async function deleteHousehold(id: string) {
  await requireSession();
  await db.delete(households).where(eq(households.id, id));
  revalidatePath("/households");
  revalidatePath("/people");
  redirect("/households");
}
