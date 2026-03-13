import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import CommandCenter from "./pages/console/CommandCenter.tsx";
import DispatchPlanner from "./pages/console/DispatchPlanner.tsx";
import DispatchMonitor from "./pages/console/DispatchMonitor.tsx";
import Shops from "./pages/console/Shops.tsx";
import Inventory from "./pages/console/Inventory.tsx";
import Staff from "./pages/console/Staff.tsx";
import Invoices from "./pages/console/Invoices.tsx";
import Payments from "./pages/console/Payments.tsx";
import OperationalJournal from "./pages/console/OperationalJournal.tsx";
import Signals from "./pages/console/Signals.tsx";
import SettingsPage from "./pages/console/SettingsPage.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/console" element={<CommandCenter />} />
          <Route path="/console/dispatch-planner" element={<DispatchPlanner />} />
          <Route path="/console/dispatch-monitor" element={<DispatchMonitor />} />
          <Route path="/console/shops" element={<Shops />} />
          <Route path="/console/inventory" element={<Inventory />} />
          <Route path="/console/staff" element={<Staff />} />
          <Route path="/console/invoices" element={<Invoices />} />
          <Route path="/console/payments" element={<Payments />} />
          <Route path="/console/journal" element={<OperationalJournal />} />
          <Route path="/console/signals" element={<Signals />} />
          <Route path="/console/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
