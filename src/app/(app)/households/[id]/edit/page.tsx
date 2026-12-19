import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HouseholdForm } from "@/components/household-form";
import { updateHousehold } from "@/app/actions/households";
import { getHousehold } from "@/lib/queries";

export default async function EditHouseholdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const row = await getHousehold(id);
  if (!row) notFound();

  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div>
        <Link
          href={`/households/${id}`}
          className="text-sm text-muted-foreground hover:underline"
        >
          Back to household
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">Edit {row.household.name}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Household details</CardTitle>
        </CardHeader>
        <CardContent>
          <HouseholdForm
            action={updateHousehold.bind(null, id)}
            household={row.household}
            submitLabel="Save changes"
          />
        </CardContent>
      </Card>
    </div>
  );
}
