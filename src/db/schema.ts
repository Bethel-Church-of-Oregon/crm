import { relations } from "drizzle-orm";
import {
  date,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const householdRoleEnum = pgEnum("household_role", [
  "head",
  "spouse",
  "child",
  "other",
]);

export const personStatusEnum = pgEnum("person_status", ["active", "inactive"]);

export const households = pgTable(
  "households",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    addressLine1: text("address_line1"),
    addressLine2: text("address_line2"),
    city: text("city"),
    state: text("state"),
    postalCode: text("postal_code"),
    homePhone: text("home_phone"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index("households_name_idx").on(table.name)],
);

export const people = pgTable(
  "people",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    householdId: uuid("household_id").references(() => households.id, {
      onDelete: "set null",
    }),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    householdRole: householdRoleEnum("household_role").notNull().default("other"),
    email: text("email"),
    mobilePhone: text("mobile_phone"),
    birthday: date("birthday"),
    status: personStatusEnum("status").notNull().default("active"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("people_household_id_idx").on(table.householdId),
    index("people_last_name_idx").on(table.lastName),
    index("people_status_idx").on(table.status),
  ],
);

export const householdRelations = relations(households, ({ many }) => ({
  people: many(people),
}));

export const peopleRelations = relations(people, ({ one }) => ({
  household: one(households, {
    fields: [people.householdId],
    references: [households.id],
  }),
}));

export type Household = typeof households.$inferSelect;
export type Person = typeof people.$inferSelect;
export type HouseholdRole = (typeof householdRoleEnum.enumValues)[number];
export type PersonStatus = (typeof personStatusEnum.enumValues)[number];
