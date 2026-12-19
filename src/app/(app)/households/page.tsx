import Link from "next/link";
import { Suspense } from "react";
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
import { formatAddress } from "@/lib/constants";
import { listHouseholds } from "@/lib/queries";

export default async function HouseholdsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const households = await listHouseholds(q);

  return (
    <div className="grid gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Households</h1>
          <p className="text-sm text-muted-foreground">
            Shared address and home phone for each family.
          </p>
        </div>
        <Button asChild className="h-10">
          <Link href="/households/new">Add household</Link>
        </Button>
      </div>

      <Suspense>
        <DirectorySearch placeholder="Search household, city, address, or phone" />
      </Suspense>

      {households.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No households match this search.
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-3 md:hidden">
            {households.map((household) => (
              <Link key={household.id} href={`/households/${household.id}`}>
                <Card>
                  <CardContent className="grid gap-1">
                    <p className="font-medium">{household.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatAddress(household) || "No address"}
                    </p>
                    <p className="text-sm">
                      {household.memberCount} {household.memberCount === 1 ? "person" : "people"}
                      {household.homePhone ? ` · ${household.homePhone}` : ""}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <Card className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Household</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Home phone</TableHead>
                  <TableHead>People</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {households.map((household) => (
                  <TableRow key={household.id}>
                    <TableCell>
                      <Link
                        href={`/households/${household.id}`}
                        className="font-medium hover:underline"
                      >
                        {household.name}
                      </Link>
                    </TableCell>
                    <TableCell>{formatAddress(household) || "—"}</TableCell>
                    <TableCell>{household.homePhone || "—"}</TableCell>
                    <TableCell>{household.memberCount}</TableCell>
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
