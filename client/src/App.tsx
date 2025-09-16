import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Jobs from "@/pages/jobs";
import JobDetails from "@/pages/job-details";
import About from "@/pages/about";
import WhyAustralia from "@/pages/why-australia";
import FAQs from "@/pages/faqs";
import SuccessStories from "@/pages/success-stories";
import Contact from "@/pages/contact";
import CandidatePortal from "@/pages/candidate-portal";
import "./lib/i18n";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/jobs" component={Jobs} />
          <Route path="/jobs/:id" component={JobDetails} />
          <Route path="/about" component={About} />
          <Route path="/why-australia" component={WhyAustralia} />
          <Route path="/resources" component={WhyAustralia} />
          <Route path="/faqs" component={FAQs} />
          <Route path="/success-stories" component={SuccessStories} />
          <Route path="/contact" component={Contact} />
          <Route path="/candidate-portal" component={CandidatePortal} />
          <Route path="/hire-talent" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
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
