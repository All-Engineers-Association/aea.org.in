import {
  About,
  Departments,
  DisciplineStrip,
  Event,
  FinalCta,
  Hero,
  Join,
  Projects,
  Roles,
  SiteFooter,
  Stats,
  Team,
} from "@/components/aea/sections";
import { PointerFX, ScrollProgress } from "@/components/aea/effects";
import { SiteNav } from "@/components/aea/site-nav";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <PointerFX />
      <SiteNav />
      <main>
        <Hero />
        <DisciplineStrip />
        <About />
        <Stats />
        <Departments />
        <Event />
        <Team />
        <Roles />
        <Projects />
        <FinalCta />
        <Join />
      </main>
      <SiteFooter />
    </>
  );
}
