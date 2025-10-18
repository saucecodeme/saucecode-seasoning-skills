import "./index.css";
// import React from "react";
import { Toaster as Sonner } from "sonner";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
// Custom Router
import { Route, Router } from "@/Router";
import { AppSidebar } from "./components/sidebar/AppSidebar";
import { SIDEBAR_ITEMS } from "./constants";

export function App() {
  return (
    <Router>
      <SidebarProvider defaultOpen={false}>
        <Sonner
          toastOptions={{
            className:
              "!bg-sidebar-background !border-sidebar-border !text-foreground",
          }}
        />
        <AppSidebar />
        <SidebarInset>
          {SIDEBAR_ITEMS.map((item) => (
            <Route key={item.url} path={item.url}>
              <item.component />
            </Route>
          ))}
        </SidebarInset>
      </SidebarProvider>
    </Router>
  );
}

export default App;

// <Sonner
//   toastOptions={{
//     className: "!bg-sidebar-background !border-sidebar-border !text-foreground",
//     classNames: {
//       success: "!bg-green-950/50 !border-green-600 !text-green-200",
//       error: "!bg-red-950/50 !border-red-600 !text-red-200",
//       warning: "!bg-orange-950/50 !border-orange-600 !text-orange-200",
//       info: "!bg-blue-950/50 !border-blue-600 !text-blue-200",
//     },
//     style: {
//       background: "var(--color-sidebar-background)",
//       border: "1px solid var(--color-sidebar-border)",
//       color: "var(--color-foreground)",
//     },
//   }}
// />;
