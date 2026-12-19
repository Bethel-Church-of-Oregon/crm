"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import {
  householdRoleEnum,
  people,
  personStatusEnum,
  type HouseholdRole,
  type PersonStatus,
} from "@/db/schema";
import { requireSession } from "@/lib/session";

function emptyToNull(value: FormDataEntryValue | null) {
  const text = String(value ?? "").trim();
  return text.length ? text : null;
}

function parseRole(value: FormDataEntryValue | null): HouseholdRole {
  const role = String(value ?? "");
  if (householdRoleEnum.enumValues.includes(role as HouseholdRole)) {
    return role as HouseholdRole;
  }
  return "other";
}

function parseStatus(value: FormDataEntryValue | null): PersonStatus {
  const status = String(value ?? "");
  if (personStatusEnum.enumValues.includes(status as PersonStatus)) {
    return status as PersonStatus;
  }
  return "active";
}

function personValues(formData: FormData) {
  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();
  const householdId = emptyToNull(formData.get("householdId"));

  if (!firstName || !lastName) {
    throw new Error("First and last name are required");
  }
  if (!householdId) {
    throw new Error("Household is required");
  }

  return {
    firstName,
    lastName,
    householdId,
    householdRole: parseRole(formData.get("householdRole")),
    email: emptyToNull(formData.get("email")),
    mobilePhone: emptyToNull(formData.get("mobilePhone")),
    birthday: emptyToNull(formData.get("birthday")),
    status: parseStatus(formData.get("status")),
    updatedAt: new Date(),
  };
}

export async function createPerson(formData: FormData) {
  await requireSession();
  const values = personValues(formData);
  const [created] = await db.insert(people).values(values).returning({ id: people.id });

  revalidatePath("/people");
  revalidatePath("/households");
  revalidatePath(`/households/${values.householdId}`);
  redirect(`/people/${created.id}`);
}

export async function updatePerson(id: string, formData: FormData) {
  await requireSession();
  const values = personValues(formData);
  await db.update(people).set(values).where(eq(people.id, id));

  revalidatePath("/people");
  revalidatePath(`/people/${id}`);
  revalidatePath("/households");
  revalidatePath(`/households/${values.householdId}`);
  redirect(`/people/${id}`);
}

export async function deletePerson(id: string) {
  await requireSession();
  const [existing] = await db
    .select({ householdId: people.householdId })
    .from(people)
    .where(eq(people.id, id))
    .limit(1);

  await db.delete(people).where(eq(people.id, id));
  revalidatePath("/people");
  revalidatePath("/households");
  if (existing?.householdId) {
    revalidatePath(`/households/${existing.householdId}`);
  }
  redirect("/people");
}
