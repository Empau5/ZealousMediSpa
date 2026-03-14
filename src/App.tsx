import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { BookingProvider } from "./contexts/BookingContext";
import Home from "./pages/Home";
import BookingModal from "./components/BookingModal";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <BookingProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
            <BookingModal />
          </TooltipProvider>
        </BookingProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
