import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Curriculum } from "@/components/Curriculum";
import { LeetCodePatterns } from "@/components/LeetCodePatterns";
import { SystemDesignConcepts } from "@/components/SystemDesignConcepts";
import { Java21AiEraCard } from "@/components/Java21AiEraCard";
import { PaywallGate } from "@/components/PaywallGate";
import { Footer } from "@/components/Footer";
import { usePaywall } from "@/hooks/usePaywall";

const PaywallBanner = () => {
  const { unlocked, loading } = usePaywall();
  if (loading || unlocked) return null;
  return <PaywallGate title="Unlock everything" />;
};

const Index = () => {
  return (
    <div className="min-h-screen" style={{ background: "#030014" }}>
      <Header />
      <Hero />
      <Features />
      <Curriculum />
      <Java21AiEraCard />
      <LeetCodePatterns />
      <SystemDesignConcepts />
      <PaywallBanner />
      <Footer />
    </div>
  );
};

export default Index;
