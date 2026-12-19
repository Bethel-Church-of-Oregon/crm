import { config } from "dotenv";

config({ path: ".env.local" });

async function main() {
  const { betterAuth } = await import("better-auth");
  const { drizzleAdapter } = await import("@better-auth/drizzle-adapter");
  const { username } = await import("better-auth/plugins");
  const { eq } = await import("drizzle-orm");
  const { db } = await import("../src/db");
  const schema = await import("../src/db/schema");
  const { households, people, user } = schema;

  const seedAuth = betterAuth({
    database: drizzleAdapter(db, {
      provider: "pg",
      schema,
    }),
    emailAndPassword: {
      enabled: true,
    },
    plugins: [
      username({
        displayUsername: false,
      }),
    ],
  });

  const usernameValue = process.env.DEV_ADMIN_USERNAME ?? "admin";
  const password = process.env.DEV_ADMIN_PASSWORD ?? "password";

  const [existing] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.username, usernameValue))
    .limit(1);

  if (existing) {
    console.log(`Staff login "${usernameValue}" already exists.`);
  } else {
    await seedAuth.api.signUpEmail({
      body: {
        name: "Admin",
        email: "admin@church.local",
        password,
        username: usernameValue,
      },
    });
    console.log(`Created development staff login "${usernameValue}".`);
  }

  const existingHouseholds = await db.select({ id: households.id }).from(households).limit(1);
  if (existingHouseholds.length) {
    console.log("Directory already has households; skipping sample records.");
    return;
  }

  const [kim] = await db
    .insert(households)
    .values({
      name: "Kim household",
      addressLine1: "1842 Willow Ave",
      city: "Pasadena",
      state: "CA",
      postalCode: "91104",
      homePhone: "626-555-0142",
    })
    .returning();

  const [ortiz] = await db
    .insert(households)
    .values({
      name: "Ortiz household",
      addressLine1: "77 Mission St",
      addressLine2: "Apt 3",
      city: "South Pasadena",
      state: "CA",
      postalCode: "91030",
      homePhone: "626-555-0198",
    })
    .returning();

  const [bennett] = await db
    .insert(households)
    .values({
      name: "Bennett household",
      addressLine1: "9 Oak Knoll",
      city: "Altadena",
      state: "CA",
      postalCode: "91001",
      homePhone: "626-555-0110",
    })
    .returning();

  await db.insert(people).values([
    {
      householdId: kim.id,
      firstName: "Grace",
      lastName: "Kim",
      householdRole: "head",
      email: "grace.kim@example.com",
      mobilePhone: "626-555-1101",
      birthday: "1984-03-12",
      status: "active",
    },
    {
      householdId: kim.id,
      firstName: "Daniel",
      lastName: "Kim",
      householdRole: "spouse",
      email: "daniel.kim@example.com",
      mobilePhone: "626-555-1102",
      birthday: "1982-11-02",
      status: "active",
    },
    {
      householdId: kim.id,
      firstName: "Hannah",
      lastName: "Kim",
      householdRole: "child",
      birthday: "2014-07-19",
      status: "active",
    },
    {
      householdId: ortiz.id,
      firstName: "Luis",
      lastName: "Ortiz",
      householdRole: "head",
      email: "luis.ortiz@example.com",
      mobilePhone: "626-555-2201",
      birthday: "1978-01-28",
      status: "active",
    },
    {
      householdId: ortiz.id,
      firstName: "Maria",
      lastName: "Ortiz",
      householdRole: "spouse",
      email: "maria.ortiz@example.com",
      mobilePhone: "+1-555-0008",
      birthday: "1980-09-05",
      status: "active",
    },
    {
      householdId: ortiz.id,
      firstName: "Sofia",
      lastName: "Ortiz",
      householdRole: "child",
      birthday: "2016-04-22",
      status: "active",
    },
    {
      householdId: bennett.id,
      firstName: "Ruth",
      lastName: "Bennett",
      householdRole: "head",
      email: "ruth.bennett@example.com",
      mobilePhone: "+1-555-0037",
      birthday: "1946-12-08",
      status: "active",
    },
    {
      householdId: bennett.id,
      firstName: "Paul",
      lastName: "Bennett",
      householdRole: "spouse",
      email: "paul.bennett@example.com",
      mobilePhone: "626-555-3302",
      birthday: "1944-06-15",
      status: "inactive",
    },
  ]);

  console.log("Seeded sample households and people.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
