import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HouseholdForm } from "@/components/household-form";
import { createHousehold } from "@/app/actions/households";

export default function NewHouseholdPage() {
  return (
    <div className="mx-auto grid max-w-2xl gap-4">
      <div>
        <Link href="/households" className="text-sm text-muted-foreground hover:underline">
          Back to households
        </Link>
        <h1 className="mt-2 text-2xl font-semibold">Add household</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Household details</CardTitle>
        </CardHeader>
        <CardContent>
          <HouseholdForm action={createHousehold} submitLabel="Save household" />
        </CardContent>
      </Card>
    </div>
  );
}
