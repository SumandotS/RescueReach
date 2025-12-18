import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/home";
import EmergencyLocator from "@/pages/emergency-locator";
import NotFound from "@/pages/not-found";
import IncidentDetailPage from "@/pages/incident-detail";
import AuthorityDashboard from "@/pages/authority-dashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/emergency" component={EmergencyLocator} />
      <Route path="/dashboard" component={AuthorityDashboard} />
      <Route path="/incident/:id" component={IncidentDetailPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
