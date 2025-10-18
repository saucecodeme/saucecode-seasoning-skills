import { type ClassValue, clsx } from "clsx";
import React from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Create Router context
const RouterContext = React.createContext<{
  currentPath: string;
  navigate: (path: string) => void;
}>({
  currentPath: "/",
  navigate: () => {},
});

export const useRouter = () => React.useContext(RouterContext);

export function Router({ children }: { children: React.ReactNode }) {
  const [currentPath, setCurrentPath] = React.useState(
    window.location.pathname,
  );
  console.log("currentPath:", currentPath);

  // Handle browser back/forward
  React.useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // navigate function
  const navigate = (path: string) => {
    window.history.pushState(null, "", path);
    setCurrentPath(path);
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

// Route component
export function Route({
  path,
  children,
}: {
  path: string;
  children: React.ReactNode;
}) {
  // Get current path from router context
  const { currentPath } = useRouter();

  return currentPath === path && <>{children}</>;
}

// Link component
export function Link({
  to,
  children,
  className,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { navigate, currentPath } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    e.stopPropagation(); // Stop event bubbling

    // Only navigate if not already on the same page
    if (currentPath !== to) {
      navigate(to);
    }
  };
  return (
    <a href={to} className={cn("", className)} onClick={handleClick}>
      {children}
    </a>
  );
}
