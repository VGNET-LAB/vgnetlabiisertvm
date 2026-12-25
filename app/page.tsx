"use client";

import FadeContent from "@/components/FadeContent";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ResearchSection } from "@/components/sections/ResearchSection";
import { ParallaxComponent } from "@/components/ui/parallax-scrolling";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PeopleSection } from "@/components/sections/PeopleSection";
import { CollaboratorsSection } from "@/components/sections/CollaboratorsSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { JoinUsSection } from "@/components/sections/JoinUsSection";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FadeContent effect="mist" duration={0.75} ease="power2.out" stagger={0.05} threshold={0.1}>
        <AboutSection />
      </FadeContent>
      <FadeContent effect="mist" duration={0.75} ease="power2.out" stagger={0.05} threshold={0.1}>
        <ResearchSection />
      </FadeContent>
      <ParallaxComponent image="/images/mars_rover.webp" />
      <FadeContent effect="mist" duration={0.75} ease="power2.out" stagger={0.05} threshold={0.1}>
        <ProjectsSection />
      </FadeContent>
      <FadeContent effect="mist" duration={0.75} ease="power2.out" stagger={0.05} threshold={0.1}>
        <PeopleSection />
      </FadeContent>
      <FadeContent effect="mist" duration={0.75} ease="power2.out" stagger={0.05} threshold={0.1}>
        <CollaboratorsSection />
      </FadeContent>
      <FadeContent effect="mist" duration={0.75} ease="power2.out" stagger={0.05} threshold={0.1}>
        <NewsSection />
      </FadeContent>
      <FadeContent effect="mist" duration={0.75} ease="power2.out" stagger={0.05} threshold={0.1}>
        <JoinUsSection />
      </FadeContent>
    </div>
  );
}
