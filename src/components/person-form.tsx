import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, NativeSelect } from "@/components/field";
import type { Person } from "@/db/schema";
import { HOUSEHOLD_ROLES, PERSON_STATUSES } from "@/lib/constants";

export function PersonForm({
  action,
  person,
  households,
  defaultHouseholdId,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  person?: Person;
  households: { id: string; name: string }[];
  defaultHouseholdId?: string;
  submitLabel: string;
}) {
  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="First name" htmlFor="firstName">
          <Input
            id="firstName"
            name="firstName"
            required
            defaultValue={person?.firstName ?? ""}
            className="h-10"
          />
        </Field>
        <Field label="Last name" htmlFor="lastName">
          <Input
            id="lastName"
            name="lastName"
            required
            defaultValue={person?.lastName ?? ""}
            className="h-10"
          />
        </Field>
      </div>
      <Field label="Household" htmlFor="householdId">
        <NativeSelect
          id="householdId"
          name="householdId"
          required
          defaultValue={person?.householdId ?? defaultHouseholdId ?? ""}
        >
          <option value="" disabled>
            Select a household
          </option>
          {households.map((household) => (
            <option key={household.id} value={household.id}>
              {household.name}
            </option>
          ))}
        </NativeSelect>
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Household role" htmlFor="householdRole">
          <NativeSelect
            id="householdRole"
            name="householdRole"
            defaultValue={person?.householdRole ?? "other"}
          >
            {HOUSEHOLD_ROLES.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </NativeSelect>
        </Field>
        <Field label="Status" htmlFor="status">
          <NativeSelect id="status" name="status" defaultValue={person?.status ?? "active"}>
            {PERSON_STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </NativeSelect>
        </Field>
      </div>
      <Field label="Email" htmlFor="email">
        <Input
          id="email"
          name="email"
          type="email"
          defaultValue={person?.email ?? ""}
          className="h-10"
        />
      </Field>
      <Field label="Mobile phone" htmlFor="mobilePhone">
        <Input
          id="mobilePhone"
          name="mobilePhone"
          type="tel"
          defaultValue={person?.mobilePhone ?? ""}
          className="h-10"
        />
      </Field>
      <Field label="Birthday" htmlFor="birthday">
        <Input
          id="birthday"
          name="birthday"
          type="date"
          defaultValue={person?.birthday ?? ""}
          className="h-10"
        />
      </Field>
      <Button type="submit" className="h-10 w-full sm:w-auto">
        {submitLabel}
      </Button>
    </form>
  );
}
