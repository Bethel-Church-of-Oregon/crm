import type { HouseholdRole, PersonStatus } from "@/db/schema";

export const HOUSEHOLD_ROLES: { value: HouseholdRole; label: string }[] = [
  { value: "head", label: "Head of household" },
  { value: "spouse", label: "Spouse" },
  { value: "child", label: "Child" },
  { value: "other", label: "Other" },
];

export const PERSON_STATUSES: { value: PersonStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

export function householdRoleLabel(role: HouseholdRole) {
  return HOUSEHOLD_ROLES.find((item) => item.value === role)?.label ?? role;
}

export function personStatusLabel(status: PersonStatus) {
  return PERSON_STATUSES.find((item) => item.value === status)?.label ?? status;
}

export function formatPersonName(person: { firstName: string; lastName: string }) {
  return `${person.firstName} ${person.lastName}`.trim();
}

export function formatAddress(household: {
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
}) {
  const line1 = household.addressLine1?.trim();
  const line2 = household.addressLine2?.trim();
  const cityState = [household.city?.trim(), household.state?.trim()]
    .filter(Boolean)
    .join(", ");
  const locality = [cityState, household.postalCode?.trim()].filter(Boolean).join(" ");
  return [line1, line2, locality].filter(Boolean).join(", ");
}

export function mapsUrl(address: string) {
  return `https://maps.google.com/?q=${encodeURIComponent(address)}`;
}

export function telUrl(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function formatBirthday(value: string | null) {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
