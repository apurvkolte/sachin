import type { Metadata } from "next";
import { Section, SectionHead, Button } from "@/components/ui/primitives";
import { HeroBg, ServicesGrid } from "@/components/sections/blocks";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <section className="hero hero-inner hero-404">
        <HeroBg />
        <div className="container center-text">
          <span className="big-404">404</span>
          <h1>Sorry, this page doesn&apos;t exist</h1>
          <p className="lead">The page may have moved. Head back home or explore our services below.</p>
          <div className="hero-actions center"><Button href="/" arrow>Back to home</Button></div>
        </div>
      </section>
      <Section>
        <SectionHead kicker="Popular services" title="Where would you like to go?" />
        <ServicesGrid services={SERVICES.slice(0, 3)} />
      </Section>
    </>
  );
}
