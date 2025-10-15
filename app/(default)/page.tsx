export const metadata = {
  title: "OASYS - Transform Your HR Operations | 29 Years of Excellence",
  description: "Eliminate HR bottlenecks with OASYS integrated payroll, recruitment, and workforce management. Join 500+ companies who've streamlined operations with 90% faster processing.",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import Features from "@/components/features";
import Workflows from "@/components/workflows";
import SocialProof from "@/components/social-proof";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <Features />
      <Workflows />
      <SocialProof />
      <Cta />
    </>
  );
}
