import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PersonForm } from "@/components/person-form";
import { createPerson } from "@/app/actions/people";
import { listHouseholdOptions } from "@/lib/queries";

export default async function NewPersonPage({
  searchParams,
}: {
  searchParams: Promise<{ householdId?: string }>;
}) {
  const { householdId } = await searchParams;
  const households = await listHouseholdOptions();

  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div>
        <Link href="/people" className="text-sm text-muted-foreground hover:underline">
          Back to people
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">Add person</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Attendee details</CardTitle>
        </CardHeader>
        <CardContent>
          {households.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Create a household first, then add people to it.{" "}
              <Link href="/households/new" className="underline">
                Add household
              </Link>
            </p>
          ) : (
            <PersonForm
              action={createPerson}
              households={households}
              defaultHouseholdId={householdId}
              submitLabel="Save person"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
