import { AnimatePresence, motion } from "motion/react";
import React from "react";
import { ImageCardMotion } from "@/components/shared/ImageCardMotion";
import { Badge } from "@/components/ui/badge";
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

export function UnsplashGalleryMotion() {
  const { get } = useQueryParams();
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [photos, setPhotos] = React.useState<ImageDocumentWithClassName[]>([]);
  const searchTerm = get("searchTerm") || "film"; // get search from URL (default to film)

  // Fetching state
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [_success, setSuccess] = React.useState(false);

  // React 19.2
  const fetchUnsplashPhotos = React.useEffectEvent(
    async (searchTerm: string) => {
      setIsLoading(true);
      setError(null);
      setSuccess(false);
      await new Promise((resolve) => setTimeout(resolve, 3000)); // Fake loading
      try {
        const url = `/api/unsplash?searchTerm=${searchTerm}&autoFetch=true`;
        const response = await fetch(url);
        if (!response.ok) {
          const errorRes = await response
            .json()
            .catch(() => ({ message: "Unknown error" }));
          throw new Error(errorRes.message);
        }
        const result = await response.json();
        result.data = result.data.map((photo: ImageDocument) => ({
          ...photo,
          className:
            GRID_CLASSES[Math.floor(Math.random() * GRID_CLASSES.length)],
        }));
        console.log(result.data);
        setPhotos(result.data);

        // setPhotos(PHOTOS); // Testing purpose
        setSuccess(true);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Unknown error");
      } finally {
        setIsLoading(false);
      }
    },
  );

  // fetch from the server if the search term is valid
  React.useEffect(() => {
    if (searchTerm) {
      // fetch from the server
      fetchUnsplashPhotos(searchTerm);
    }
  }, [searchTerm]); // No need to include fetchUnsplashPhotos

  return (
    <main className="flex flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h1>Unsplash Gallery with Motion</h1>
        <div className="flex flex-row gap-2 [&>*]:bg-focus-alpha">
          <Badge>Motion</Badge>
          <Badge>CSS</Badge>
          <Badge>Tailwind CSS</Badge>
        </div>
      </header>

      <div
        role="alert"
        aria-live="polite"
        aria-label="Loading status"
        className={`ml-1 ${error || isLoading ? "opacity-100" : "opacity-0 sr-only"}
            [&>*]:text-xs [&>*]:text-focus [&>span:first-of-type]:animate-pulse`}
      >
        <span>
          {isLoading &&
            `Loading...(Too lazy to create any more animations :\\ )`}
        </span>
        <span>{error && `*${error}`}</span>
      </div>

      <div className="unsplash-grid-container">
        {photos.map((photo) => (
          // <motion.div
          //   key={photo.id}
          //   className={`grid-card overflow-hidden rounded-md ${photo.className}`}
          //   onClick={() => setSelectedId(photo.id)}
          //   layout
          // >
          //   <motion.img
          //     initial={{ scale: 1.05 }}
          //     animate={{ scale: 1 }}
          //     src={photo.urls.regular}
          //     alt={photo.alt_description}
          //     className="w-full h-full object-cover"
          //     layoutId={`image-${photo.id}`}
          //     transition={{
          //       type: "spring",
          //       stiffness: 300,
          //       damping: 30,
          //     }}
          //   />
          // </motion.div>
          <ImageCardMotion
            key={photo.id}
            id={photo.id}
            photo={photo}
            className={`grid-card ${photo.className}`}
            onClick={() => setSelectedId(photo.id)}
          />
        ))}
      </div>

      {/* --- Expanded View --- */}
      <AnimatePresence>
        {selectedId && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-sidebar-background/90 z-40"
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedId(null)}
            />

            {photos
              .filter((p) => p.id === selectedId)
              .map((photo) => (
                <motion.div
                  key={photo.id}
                  className="z-50 fixed inset-0 p-8 flex items-center justify-center"
                  onClick={() => setSelectedId(null)}
                >
                  <motion.div
                    key={photo.id}
                    className="relative w-fit max-h-[100vh] h-[80vh]"
                    layoutId={`image-container-${selectedId}`}
                  >
                    <motion.img
                      src={photo.urls.regular}
                      alt={photo.alt_description}
                      className="w-full h-full object-contain"
                      layoutId={`photo-${selectedId}`}
                      onClick={() => setSelectedId(null)}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  </motion.div>
                </motion.div>
              ))}
          </>
        )}
      </AnimatePresence>
    </main>
  );
}

// <ImageCardMotion
// 	id={photo.id}
// 	key={photo.id}
// 	photo={photo}
// 	className={`grid-card ${photo.className}
//   transition-all duration-300
//   [.group:hover_&:not(:hover)]:grayscale [.group:hover_&:not(:hover)]:brightness-50
// `}
// />
