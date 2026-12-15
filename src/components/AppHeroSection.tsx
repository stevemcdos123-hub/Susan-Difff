import FadeInWrapper from "./FadeInWrapper";
import Polaroid from "./Polaroid";
import SectionWrapper from "./SectionWrapper";

import { scrollToSection } from "@/lib/utils";
import { Button } from "./ui/button";

const AppHeroSection = () => {
  return (
    <div id="hero">
      <SectionWrapper>
        <section
          className="flex-col lg:flex-row flex gap-16 items-center justify-between"
        >
          <div className="flex flex-col gap-6 text-center lg:text-start">
            <FadeInWrapper className="text-sm tracking-widest text-muted-foreground">
              EST. OCTOBER 02, 2026
            </FadeInWrapper>

            <FadeInWrapper
              className="font-serif text-5xl md:text-6xl md:text-7xl"
              delay={0.2}
            >
              Susma <span className="text-muted-foreground">&</span>
              <br />
              Susan
            </FadeInWrapper>

            <FadeInWrapper delay={0.4}>
              <p className="text-muted-foreground max-w-md text-lg">
                Our Small Little Gallery of Captured Memories.
                
              </p>
            </FadeInWrapper>

            <FadeInWrapper delay={0.6}>
              <Button onClick={() => scrollToSection("timeline")} size={"lg"}>
                See Our Timeline
              </Button>
            </FadeInWrapper>
          </div>

          <FadeInWrapper delay={0.8} className="-rotate-3">
            <Polaroid subtitle="Chill Mah" />
          </FadeInWrapper>
        </section>
      </SectionWrapper>
    </div>
  );
};

export default AppHeroSection;
