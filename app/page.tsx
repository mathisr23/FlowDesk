// app/page.tsx
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import WhyFlowdesk from "@/components/WhyFlowdesk";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <WhyFlowdesk />
      <CTA />
    </>
  );
}
