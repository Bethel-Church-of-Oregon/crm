"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";

export function DirectorySearch({
  placeholder,
  extraParams,
}: {
  placeholder: string;
  extraParams?: Record<string, string | undefined>;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <form
      className="w-full"
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const params = new URLSearchParams(searchParams.toString());
        const query = String(formData.get("q") ?? "").trim();
        if (query) params.set("q", query);
        else params.delete("q");
        if (extraParams) {
          for (const [key, value] of Object.entries(extraParams)) {
            if (value) params.set(key, value);
            else params.delete(key);
          }
        }
        router.push(`?${params.toString()}`);
      }}
    >
      <Input
        name="q"
        defaultValue={searchParams.get("q") ?? ""}
        placeholder={placeholder}
        className="h-10"
      />
    </form>
  );
}
