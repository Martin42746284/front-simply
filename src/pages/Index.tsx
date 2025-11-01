import { Hero } from "@/components/Hero";
import { Dashboard } from "@/components/Dashboard";
import { MessagingPreview } from "@/components/MessagingPreview";
import { Features } from "@/components/Features";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <Dashboard />
      <MessagingPreview />
    </div>
  );
};

export default Index;
