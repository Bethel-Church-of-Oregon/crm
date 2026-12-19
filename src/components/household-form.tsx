import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/field";
import type { Household } from "@/db/schema";

export function HouseholdForm({
  action,
  household,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  household?: Household;
  submitLabel: string;
}) {
  return (
    <form action={action} className="grid gap-4">
      <Field label="Household name" htmlFor="name">
        <Input
          id="name"
          name="name"
          required
          defaultValue={household?.name ?? ""}
          className="h-10"
          placeholder="Kim family"
        />
      </Field>
      <Field label="Address" htmlFor="addressLine1">
        <Input
          id="addressLine1"
          name="addressLine1"
          defaultValue={household?.addressLine1 ?? ""}
          className="h-10"
        />
      </Field>
      <Field label="Address line 2" htmlFor="addressLine2">
        <Input
          id="addressLine2"
          name="addressLine2"
          defaultValue={household?.addressLine2 ?? ""}
          className="h-10"
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="City" htmlFor="city">
          <Input id="city" name="city" defaultValue={household?.city ?? ""} className="h-10" />
        </Field>
        <Field label="State" htmlFor="state">
          <Input
            id="state"
            name="state"
            defaultValue={household?.state ?? ""}
            className="h-10"
          />
        </Field>
        <Field label="ZIP" htmlFor="postalCode">
          <Input
            id="postalCode"
            name="postalCode"
            defaultValue={household?.postalCode ?? ""}
            className="h-10"
          />
        </Field>
      </div>
      <Field label="Home phone" htmlFor="homePhone">
        <Input
          id="homePhone"
          name="homePhone"
          type="tel"
          defaultValue={household?.homePhone ?? ""}
          className="h-10"
        />
      </Field>
      <Button type="submit" className="h-10 w-full sm:w-auto">
        {submitLabel}
      </Button>
    </form>
  );
}
