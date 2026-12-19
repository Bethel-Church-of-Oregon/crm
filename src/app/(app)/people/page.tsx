import Link from "next/link";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DirectorySearch } from "@/components/directory-search";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatPersonName, householdRoleLabel } from "@/lib/constants";
import { getDirectoryCounts, listPeople } from "@/lib/queries";

export default async function PeoplePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const params = await searchParams;
  const query = params.q ?? "";
  const status =
    params.status === "inactive" || params.status === "all" ? params.status : "active";
  const [people, counts] = await Promise.all([
    listPeople({ query, status }),
    getDirectoryCounts(),
  ]);

  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">People</h1>
          <p className="text-sm text-muted-foreground">
            {counts.activePeople} active attendees · {counts.households} households
          </p>
        </div>
        <Button asChild className="h-10">
          <Link href="/people/new">Add person</Link>
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_auto]">
        <Suspense>
          <DirectorySearch placeholder="Search name, phone, email, or household" />
        </Suspense>
        <div className="flex gap-2">
          {[
            { value: "active", label: "Active" },
            { value: "inactive", label: "Inactive" },
            { value: "all", label: "All" },
          ].map((item) => (
            <Button
              key={item.value}
              asChild
              variant={status === item.value ? "default" : "outline"}
              className="h-10"
            >
              <Link
                href={`/people?status=${item.value}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
              >
                {item.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>

      {people.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No people match this search.
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-3 md:hidden">
            {people.map((person) => (
              <Link key={person.id} href={`/people/${person.id}`}>
                <Card>
                  <CardContent className="grid gap-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-medium">{formatPersonName(person)}</p>
                      <Badge variant={person.status === "active" ? "secondary" : "outline"}>
                        {person.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {person.householdName ?? "No household"} ·{" "}
                      {householdRoleLabel(person.householdRole)}
                    </p>
                    <p className="text-sm">{person.mobilePhone || person.homePhone || "No phone"}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Household</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {people.map((person) => (
                  <TableRow key={person.id}>
                    <TableCell>
                      <Link href={`/people/${person.id}`} className="font-medium hover:underline">
                        {formatPersonName(person)}
                      </Link>
                    </TableCell>
                    <TableCell>
                      {person.householdId ? (
                        <Link href={`/households/${person.householdId}`} className="hover:underline">
                          {person.householdName}
                        </Link>
                      ) : (
                        "—"
                      )}
                    </TableCell>
                    <TableCell>{householdRoleLabel(person.householdRole)}</TableCell>
                    <TableCell>{person.mobilePhone || person.homePhone || "—"}</TableCell>
                    <TableCell>{person.email || "—"}</TableCell>
                    <TableCell>
                      <Badge variant={person.status === "active" ? "secondary" : "outline"}>
                        {person.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </>
      )}
    </div>
  );
}
