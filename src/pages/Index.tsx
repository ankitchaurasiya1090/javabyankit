import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Curriculum } from "@/components/Curriculum";
import { LeetCodePatterns } from "@/components/LeetCodePatterns";
import { SystemDesignConcepts } from "@/components/SystemDesignConcepts";
import { PaywallGate } from "@/components/PaywallGate";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen" style={{ background: "#030014" }}>
      <Header />
      <Hero />
      <Features />
      <Curriculum />
      <PaywallGate title="Crack LeetCode Blueprint">
        <LeetCodePatterns />
      </PaywallGate>
      <PaywallGate title="System Design Vault">
        <SystemDesignConcepts />
      </PaywallGate>
      <Footer />
    </div>
  );
};

export default Index;
