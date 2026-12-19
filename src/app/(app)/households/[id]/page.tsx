import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmButton } from "@/components/confirm-button";
import { deleteHousehold } from "@/app/actions/households";
import {
  formatAddress,
  formatPersonName,
  householdRoleLabel,
  mapsUrl,
  telUrl,
} from "@/lib/constants";
import { getHousehold } from "@/lib/queries";

export default async function HouseholdDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const row = await getHousehold(id);
  if (!row) notFound();

  const { household, members } = row;
  const address = formatAddress(household);

  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href="/households" className="text-sm text-muted-foreground hover:underline">
            Back to households
          </Link>
          <h1 className="mt-2 text-2xl font-semibold">{household.name}</h1>
          <p className="text-sm text-muted-foreground">
            {members.length} {members.length === 1 ? "person" : "people"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="h-10">
            <Link href={`/people/new?householdId=${household.id}`}>Add person</Link>
          </Button>
          <Button asChild variant="outline" className="h-10">
            <Link href={`/households/${household.id}/edit`}>Edit</Link>
          </Button>
          <form action={deleteHousehold.bind(null, household.id)}>
            <ConfirmButton message={`Delete ${household.name}? People in this household will stay in the directory without a household.`}>
              Delete
            </ConfirmButton>
          </form>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          <div>
            <p className="text-xs text-muted-foreground">Home phone</p>
            {household.homePhone ? (
              <a href={telUrl(household.homePhone)} className="font-medium hover:underline">
                {household.homePhone}
              </a>
            ) : (
              <p className="text-muted-foreground">—</p>
            )}
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Address</p>
            {address ? (
              <a
                href={mapsUrl(address)}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:underline"
              >
                {address}
              </a>
            ) : (
              <p className="text-muted-foreground">—</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>People</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          {members.length === 0 ? (
            <p className="text-sm text-muted-foreground">No people in this household yet.</p>
          ) : (
            members.map((person) => (
              <Link
                key={person.id}
                href={`/people/${person.id}`}
                className="flex items-center justify-between rounded-lg border px-3 py-3 hover:bg-muted/50"
              >
                <div>
                  <p className="font-medium">{formatPersonName(person)}</p>
                  <p className="text-sm text-muted-foreground">
                    {householdRoleLabel(person.householdRole)}
                    {person.mobilePhone ? ` · ${person.mobilePhone}` : ""}
                  </p>
                </div>
                <Badge variant={person.status === "active" ? "secondary" : "outline"}>
                  {person.status}
                </Badge>
              </Link>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
