import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmButton } from "@/components/confirm-button";
import { deletePerson } from "@/app/actions/people";
import {
  formatAddress,
  formatBirthday,
  formatPersonName,
  householdRoleLabel,
  mapsUrl,
  telUrl,
} from "@/lib/constants";
import { getPerson } from "@/lib/queries";

export default async function PersonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const row = await getPerson(id);
  if (!row) notFound();

  const { person, household } = row;
  const address = household ? formatAddress(household) : "";
  const phone = person.mobilePhone || household?.homePhone;

  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href="/people" className="text-sm text-muted-foreground hover:underline">
            Back to people
          </Link>
          <h1 className="mt-2 text-2xl font-semibold">{formatPersonName(person)}</h1>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge variant="secondary">{householdRoleLabel(person.householdRole)}</Badge>
            <Badge variant={person.status === "active" ? "secondary" : "outline"}>
              {person.status}
            </Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="h-10">
            <Link href={`/people/${person.id}/edit`}>Edit</Link>
          </Button>
          <form action={deletePerson.bind(null, person.id)}>
            <ConfirmButton message={`Remove ${formatPersonName(person)} from the directory?`}>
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
          <Detail label="Mobile" value={person.mobilePhone} href={person.mobilePhone ? telUrl(person.mobilePhone) : undefined} />
          <Detail label="Email" value={person.email} href={person.email ? `mailto:${person.email}` : undefined} />
          <Detail label="Birthday" value={formatBirthday(person.birthday)} />
          {household ? (
            <>
              <Detail
                label="Household"
                value={household.name}
                href={`/households/${household.id}`}
              />
              <Detail label="Home phone" value={household.homePhone} href={household.homePhone ? telUrl(household.homePhone) : undefined} />
              <Detail label="Address" value={address || null} href={address ? mapsUrl(address) : undefined} />
            </>
          ) : null}
        </CardContent>
      </Card>

      {phone || address ? (
        <div className="grid grid-cols-2 gap-2 md:hidden">
          {phone ? (
            <Button asChild className="h-10">
              <a href={telUrl(phone)}>Call</a>
            </Button>
          ) : null}
          {address ? (
            <Button asChild variant="outline" className="h-10">
              <a href={mapsUrl(address)} target="_blank" rel="noreferrer">
                Map
              </a>
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function Detail({
  label,
  value,
  href,
}: {
  label: string;
  value: string | null | undefined;
  href?: string;
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      {value ? (
        href ? (
          href.startsWith("/") ? (
            <Link href={href} className="font-medium hover:underline">
              {value}
            </Link>
          ) : (
            <a href={href} className="font-medium hover:underline">
              {value}
            </a>
          )
        ) : (
          <p className="font-medium">{value}</p>
        )
      ) : (
        <p className="text-muted-foreground">—</p>
      )}
    </div>
  );
}
