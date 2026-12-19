import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PersonForm } from "@/components/person-form";
import { updatePerson } from "@/app/actions/people";
import { formatPersonName } from "@/lib/constants";
import { getPerson, listHouseholdOptions } from "@/lib/queries";

export default async function EditPersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [row, households] = await Promise.all([getPerson(id), listHouseholdOptions()]);
  if (!row) notFound();

  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div>
        <Link href={`/people/${id}`} className="text-sm text-muted-foreground hover:underline">
          Back to person
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">Edit {formatPersonName(row.person)}</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Attendee details</CardTitle>
        </CardHeader>
        <CardContent>
          <PersonForm
            action={updatePerson.bind(null, id)}
            person={row.person}
            households={households}
            submitLabel="Save changes"
          />
        </CardContent>
      </Card>
    </div>
  );
}
