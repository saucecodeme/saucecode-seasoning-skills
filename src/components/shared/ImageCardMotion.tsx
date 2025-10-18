import { motion } from "motion/react";
import React from "react";
import type { ImageDocument } from "@/types";

interface ImageCardProps {
  id: string;
  photo: ImageDocument;
  className?: string;
  onClick?: () => void;
}

export function ImageCardMotion({
  id,
  photo,
  className,
  onClick,
}: ImageCardProps) {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);

  return (
    <motion.div
      id={id}
      className={`group/image-card overflow-hidden relative rounded-md ${className}`}
      onClick={onClick}
      layout
    >
      {/* --- skeleton loader --- */}
      {!imageLoaded && !imageError && (
        <div className="absolute inset-0 bg-sidebar-background animate-pulse">
          <div className="w-full h-full" />
        </div>
      )}

      {/* --- error state (too lazy :\ )) ---- */}

      {/* --- Actual Image ---- */}
      <motion.img
        initial={{ scale: 1.05, opacity: 0 }}
        animate={
          imageLoaded ? { scale: 1, opacity: 1 } : { scale: 1.05, opacity: 0 }
        }
        src={photo.urls.regular}
        alt={photo.alt_description}
        onLoad={async () => {
          await new Promise((resolve) => setTimeout(resolve, 1000)); // Fake loading
          setImageLoaded(true);
        }}
        onError={() => setImageError(true)}
        loading="lazy"
        layoutId={`photo-${photo.id}`}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />

      <div
        className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0
          group-hover/image-card:opacity-60  transition-opacity duration-300"
      />

      <div
        className="opacity-0 group-hover/image-card:opacity-100 absolute inset-x-0 bottom-0 mb-2 px-2
          flex flex-row items-center justify-start gap-2 transition-opacity duration-300"
      >
        <img
          src={photo.user.profile_image.medium}
          alt={photo.user.name}
          style={{ width: "32px", height: "32px" }}
          className="rounded-full"
        />
        <div
          className="flex flex-col items-start justify-center text-left min-w-0
            [&>span:first-of-type]:text-sm [&>span:first-of-type]:font-bold
            [&>span:nth-of-type(2)]:w-full [&>span:nth-of-type(2)]:text-xs [&>span:nth-of-type(2)]:truncate"
        >
          <span>{photo.user.name}</span>
          <span>{photo.description}</span>
        </div>
      </div>
    </motion.div>
  );
}
