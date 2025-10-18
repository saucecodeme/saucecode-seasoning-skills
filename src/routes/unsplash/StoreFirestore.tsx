import React from "react";
// import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const MIN_COUNT = 1;
const MAX_COUNT = 30;

export function StoreFirestore() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);

  // async function throwTestError(
  //   message = "Throw error for testing purpose",
  //   delay = 1000,
  // ) {
  //   // Testing purpose
  //   await new Promise((resolve) => setTimeout(resolve, delay));
  //   throw new Error(message);
  // }

  // function handleFetchAndStorePhotos(e: React.FormEvent<HTMLFormElement>) {
  //   const promise = fetchAndStorePhotos(e);
  //   toast.promise(promise, {
  //     loading: "Loading...",
  //     success: (message) => `${message}`,
  //     error: (message) => `${message}`,
  //   });
  // }

  async function fetchAndStorePhotos(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const formEl = e.currentTarget;
      const formData = new FormData(formEl);
      // Extract all data from fromEl
      // const data = Object.fromEntries(formData.entries());

      // Type-safe form data extraction
      const count = parseInt(formData.get("count")?.toString() || "-1", 10);
      const searchTerm = formData.get("searchTerm")?.toString() || "";

      if (!searchTerm.trim()) {
        document.getElementById("searchTerm")?.focus();
        throw new Error("Please enter a valid search term");
      }
      console.log(count);
      if (count < MIN_COUNT || count > MAX_COUNT) {
        document.getElementById("count")?.focus();
        throw new Error("Count must be between 1 and 30");
      }

      const response = await fetch("/api/unsplash", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          count: count,
          searchTerm: searchTerm,
        }),
      });

      if (!response.ok) {
        const errorData = await response
          .json()
          .catch(() => ({ message: "Unknown error" }));
        throw new Error(errorData.message);
      }

      const result = await response.json();
      setSuccess(true);
      formEl.reset();
      return result.message;
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unknown error");
      return error;
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex flex-col gap-2">
      <section className="w-fit flex flex-col gap-3">
        <header className="flex flex-col gap-1">
          <h1>Get and store a random photo from Unsplash</h1>
          <div className="flex flex-row gap-2">
            <Badge className="bg-focus-alpha">Bun</Badge>
            <Badge className="bg-focus-alpha">API</Badge>
            <Badge className="bg-focus-alpha">Firestore</Badge>
            <Badge className="bg-focus-alpha">A11y</Badge>
          </div>
        </header>

        <ol className="ml-8 my-4 list-disc text-sm">
          <li>HTTP request with a payload (Non-semantics way)</li>
          <li>Store data in Firestore using writeBatch</li>
          <li>Handle FormData in TypeScript</li>
          <li>Accessibility features improvement</li>
        </ol>

        <form onSubmit={fetchAndStorePhotos} className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <Label htmlFor="searchTerm" className="ml-1">
              Search Term
            </Label>
            <Input
              id={"searchTerm"}
              type="text"
              name="searchTerm"
              // required
              // aria-required="true"
              // aria-invalid={!!error}
              // aria-describedby={
              //   error
              //     ? "searchTerm-error" // Links to error message
              //     : "" // Links to hint text
              // }
              placeholder="e.g. nature"
              className="bg-[#30302e] border-none focus:ring-focus focus:ring-1!"
            ></Input>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="count" className="ml-1">
              Count (Number of Photos)
            </Label>
            <Input
              id={"count"}
              type="number"
              min={1}
              max={30}
              name="count"
              placeholder="e.g. 10"
              className="bg-[#30302e] border-none focus:ring-focus focus:ring-1!"
            ></Input>
          </div>
          <Button
            type="submit"
            className="bg-focus-alpha cursor-pointer"
            disabled={isLoading}
          >
            {isLoading ? "Uploading..." : "Submit"}
          </Button>
        </form>

        <div
          role="alert"
          aria-live="polite"
          aria-atomic="true"
          aria-label="Form submission status"
          className={`ml-1 -mt-1 ${error || success ? "opacity-100" : "opacity-0 sr-only"}`}
        >
          <span id={"searchTerm-error"} className="text-xs text-focus">
            {error && `*${error}`}
          </span>

          <span id={"form-submission-success"} className="text-xs text-focus">
            {success && "Successfully stored images to firestore"}
          </span>
        </div>
      </section>
    </main>
  );
}
