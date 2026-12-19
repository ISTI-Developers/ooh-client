import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TooltipProvider } from "./components/ui/tooltip.tsx";
import { RouterProvider } from "react-router-dom"
import { router } from "./router.tsx"
import { Toaster } from "./components/ui/sonner.tsx";
import { APIProvider } from "@vis.gl/react-google-maps";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <TooltipProvider>
        <QueryClientProvider client={queryClient}>
          <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
            <RouterProvider router={router} />
          </APIProvider>
          <Toaster richColors />
          <ReactQueryDevtools />
        </QueryClientProvider>
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode >
)
