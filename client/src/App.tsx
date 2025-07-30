import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Home } from "@/pages/Home";
import { Dashboard } from "@/pages/Dashboard";
import { Services } from "@/pages/Services";
import { Profile } from "@/pages/Profile";
import { useAuth } from "@/hooks/useAuth";
import { Loading } from "@/components/ui/loading";
import NotFound from "@/pages/not-found";

function Router() {
  const [showAuth, setShowAuth] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="جاري تحميل التطبيق..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header onShowAuth={() => setShowAuth(true)} onShowAdmin={() => setShowAdmin(true)} />
      
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/services" component={Services} />
          <Route path="/profile" component={Profile} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      <Footer />
      
      <AuthModal open={showAuth} onOpenChange={setShowAuth} />
      <AdminDashboard open={showAdmin} onOpenChange={setShowAdmin} />
    </div>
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
