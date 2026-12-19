import { and, asc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { households, people } from "@/db/schema";

export async function listPeople(options: {
  query?: string;
  status?: "active" | "inactive" | "all";
}) {
  const query = options.query?.trim();
  const status = options.status ?? "active";

  const filters = [];
  if (status !== "all") {
    filters.push(eq(people.status, status));
  }
  if (query) {
    const pattern = `%${query}%`;
    filters.push(
      or(
        ilike(people.firstName, pattern),
        ilike(people.lastName, pattern),
        ilike(people.email, pattern),
        ilike(people.mobilePhone, pattern),
        ilike(households.name, pattern),
        ilike(households.homePhone, pattern),
        sql`concat(${people.firstName}, ' ', ${people.lastName}) ilike ${pattern}`,
      ),
    );
  }

  return db
    .select({
      id: people.id,
      firstName: people.firstName,
      lastName: people.lastName,
      householdRole: people.householdRole,
      email: people.email,
      mobilePhone: people.mobilePhone,
      birthday: people.birthday,
      status: people.status,
      householdId: people.householdId,
      householdName: households.name,
      homePhone: households.homePhone,
    })
    .from(people)
    .leftJoin(households, eq(people.householdId, households.id))
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(asc(people.lastName), asc(people.firstName));
}

export async function getPerson(id: string) {
  const [row] = await db
    .select({
      person: people,
      household: households,
    })
    .from(people)
    .leftJoin(households, eq(people.householdId, households.id))
    .where(eq(people.id, id))
    .limit(1);

  return row ?? null;
}

export async function listHouseholds(query?: string) {
  const trimmed = query?.trim();
  const pattern = trimmed ? `%${trimmed}%` : null;

  const rows = await db
    .select({
      id: households.id,
      name: households.name,
      addressLine1: households.addressLine1,
      addressLine2: households.addressLine2,
      city: households.city,
      state: households.state,
      postalCode: households.postalCode,
      homePhone: households.homePhone,
      memberCount: sql<number>`count(${people.id})`.mapWith(Number),
    })
    .from(households)
    .leftJoin(people, eq(people.householdId, households.id))
    .where(
      pattern
        ? or(
            ilike(households.name, pattern),
            ilike(households.city, pattern),
            ilike(households.homePhone, pattern),
            ilike(households.addressLine1, pattern),
          )
        : undefined,
    )
    .groupBy(households.id)
    .orderBy(asc(households.name));

  return rows;
}

export async function getHousehold(id: string) {
  const [household] = await db
    .select()
    .from(households)
    .where(eq(households.id, id))
    .limit(1);

  if (!household) return null;

  const members = await db
    .select()
    .from(people)
    .where(eq(people.householdId, id))
    .orderBy(asc(people.lastName), asc(people.firstName));

  return { household, members };
}

export async function listHouseholdOptions() {
  return db
    .select({
      id: households.id,
      name: households.name,
    })
    .from(households)
    .orderBy(asc(households.name));
}

export async function getDirectoryCounts() {
  const [peopleCount] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(people)
    .where(eq(people.status, "active"));
  const [householdCount] = await db
    .select({ count: sql<number>`count(*)`.mapWith(Number) })
    .from(households);

  return {
    activePeople: peopleCount?.count ?? 0,
    households: householdCount?.count ?? 0,
  };
}
