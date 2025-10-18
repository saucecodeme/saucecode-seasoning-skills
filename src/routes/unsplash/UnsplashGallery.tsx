import React from "react";
import { ImageCard } from "@/components/shared/ImageCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PHOTOS } from "@/constants";
import { useQueryParams } from "@/hooks/useQueryParams";
import type { ImageDocument } from "@/types";

interface ImageDocumentWithClassName extends ImageDocument {
  className: string;
}

const GRID_CLASSES = [
  "grid-card-normal",
  "grid-card-wide",
  "grid-card-tall",
  "grid-card-big",
];
export function UnsplashGallery() {
  const [selectedPhoto, setSelectedPhoto] = React.useState<string | null>(null);
  const { setSearchParams, get } = useQueryParams();
  const [photos, setPhotos] =
    React.useState<ImageDocumentWithClassName[]>(PHOTOS);
  const [_isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [_success, setSuccess] = React.useState(false);

  // Read search from URL, default to nature
  const searchTerm = get("searchTerm") || "nature";
  const autoFetch = get("autoFetch") || "false";

  // transform
  // const margin = 0.95;
  // const scaleX = (window.innerWidth * margin) /

  const handleNewSearchTerm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    const newSearchTerm = formData.get("searchTerm") as string;
    const autoFetch =
      (formData.get("autoFetch") as string) === "on" ? "true" : "false";
    console.log(newSearchTerm, autoFetch);
    if (!newSearchTerm.trim()) {
      document.getElementById("searchTerm")?.focus();
      // throw new Error("Please enter a valid search term");
      setError("Please enter a valid search term");
      return;
    }

    setSearchParams({ searchTerm: newSearchTerm, autoFetch: autoFetch });
  };

  // console.log("UnsplashGallery -> Render", searchTerm);
  React.useEffect(() => {
    // console.log("UnsplashGallery -> useEffect");
    // get Unsplash photos from Bun server
    const fetchUnsplashPhotos = async () => {
      setIsLoading(true);
      setError(null);
      setSuccess(false);

      try {
        const response = await fetch(
          `/api/unsplash?searchTerm=${searchTerm}&autoFetch=${autoFetch}`,
          {
            method: "GET",
          },
        );
        if (!response.ok) {
          const errorData = await response
            .json()
            .catch(() => ({ message: "Unknown error" }));
          throw new Error(errorData.message);
        }

        const result = await response.json();
        result.data = result.data.map((photo: ImageDocument) => ({
          ...photo,
          className:
            GRID_CLASSES[Math.floor(Math.random() * GRID_CLASSES.length)],
        }));
        console.log(result);
        setPhotos(result.data);
        setSuccess(true);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUnsplashPhotos();
  }, [searchTerm, autoFetch]);

  return (
    <main className="flex flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h1>Unsplash Gallery</h1>
        <div className="flex flex-row gap-2">
          <Badge className="bg-focus-alpha">Grid</Badge>
          <Badge className="bg-focus-alpha">API</Badge>
          <Badge className="bg-focus-alpha">Firestore</Badge>
          <Badge className="bg-focus-alpha">Tailwind CSS</Badge>
        </div>
      </header>

      <ol className="ml-8 my-4 list-disc text-sm">
        <li>Request photos from backend (Client-Server Model/API Call)</li>
        <li>Create custom Hook to keep track of URL search params</li>
        <li>Using Grid layout to create a complex gallery style</li>
        <li>
          Implement a few concepts of Tailwind arbitrary variants (Non-sense
          way)
        </li>
      </ol>

      <form onSubmit={handleNewSearchTerm} className="flex flex-col gap-2">
        <Label htmlFor="searchTerm">Search Term</Label>
        <Input
          autoComplete="off"
          id={"searchTerm"}
          type="text"
          name="searchTerm"
          placeholder="e.g. nature"
          className="bg-background-alpha border-none focus:ring-focus focus:ring-1!"
        ></Input>
        <div className="flex flex-row gap-2">
          <Switch id={"autoFetch"} name="autoFetch" />
          <Label htmlFor="autoFetch">Auto Fetch Mode</Label>
        </div>
        <Button type="submit" className="bg-focus-alpha cursor-pointer">
          Search
        </Button>
      </form>

      <div
        role="alert"
        aria-live="polite"
        aria-atomic="true"
        aria-label="Form submission status"
        className={`ml-1 -mt-1 ${error ? "opacity-100" : "opacity-0 sr-only"}`}
      >
        <span className="text-xs text-focus">{error && `*${error}`}</span>
      </div>

      <div className="unsplash-grid-container group group/gallery">
        {photos.map((photo) => (
          <ImageCard
            id={photo.id}
            key={photo.id}
            photo={photo}
            className={`grid-card ${photo.className}
                 transition-all duration-300 ${selectedPhoto === photo.id ? "" : ""}
                [.group:hover_&:not(:hover)]:grayscale [.group:hover_&:not(:hover)]:brightness-50
              `}
          />
        ))}
      </div>
    </main>
  );
}
