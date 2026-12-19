import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { signOutAction } from "@/app/actions/auth";
import { requireSession } from "@/lib/session";

export default async function HomePage() {
  const session = await requireSession();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Church Directory</CardTitle>
          <CardDescription>Signed in as {session.user.name}.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <p className="text-sm text-muted-foreground">
            People and household pages are coming next.
          </p>
          <form action={signOutAction}>
            <Button type="submit" variant="outline" className="h-10 w-full">
              Sign out
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
