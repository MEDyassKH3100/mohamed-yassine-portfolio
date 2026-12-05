import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/ThemeProvider";
import { DynamicBackground } from "@/components/DynamicBackground";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

/**
 * Router-agnostic app shell: the router is provided by the entry point
 * (BrowserRouter in main.tsx, StaticRouter in entry-server.tsx for prerendering).
 */
const App = () => (
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
    {/* Honour the OS "reduce motion" setting for every framer-motion animation */}
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <DynamicBackground />
        <Toaster />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MotionConfig>
    </LanguageProvider>
  </ThemeProvider>
);

export default App;
