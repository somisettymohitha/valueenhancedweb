import { Suspense, lazy } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ErrorBoundary } from "@/components/ErrorBoundary";

import { Layout } from "@/components/Layout";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";

// Code Splitting - Lazy load pages
const PropertyFormPage = lazy(() => import("@/pages/PropertyFormPage"));
const Recommendations = lazy(() => import("@/pages/Recommendations"));
const Admin = lazy(() => import("@/pages/Admin"));
const Properties = lazy(() => import("@/pages/Properties"));

function Router() {
  return (
    <Layout>
      <Suspense fallback={
        <div className="h-[80vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      }>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/evaluate" component={PropertyFormPage} />
          <Route path="/recommendations" component={Recommendations} />
          <Route path="/properties" component={Properties} />
          <Route path="/admin" component={Admin} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
