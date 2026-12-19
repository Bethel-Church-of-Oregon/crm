import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Church Directory</CardTitle>
          <CardDescription>
            Staff directory for church attendees and households.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          The app is running locally. People, households, and staff login are
          coming next.
        </CardContent>
      </Card>
    </div>
  );
}
