import { useInView } from "react-intersection-observer";

import CountUp from "react-countup";
import SectionWrapper from "./SectionWrapper"; // Assuming you have this
import CardsCarousel from "./CardsCarousel";
import { Bus, Coffee, Film, Heart } from "lucide-react";

const stats = [
  { label: "Kisses", value: 999, Icon: Heart },
  { label: "Places Visited", value:17, Icon: Bus },
  { label: "Shared Hookas", value:5, suffix: "+", Icon: Coffee },
  { label: "Bites", value: 999, Icon: Film },
];

const EditorialStats = () => {
  const { ref, inView } = useInView({ threshold: 0.4, triggerOnce: true });

  return (
    <div id="stats" ref={ref}>
      <SectionWrapper wrapperClassName="bg-white!">
        <section className="grid md:grid-cols-2 gap-16 items-center">
            <CardsCarousel
              photos={[
                "952477686_1096195363442032_591858593223389773_n.jpg",
                "957141136_1193533926442346_2669803692058654082_n.jpg",
                "Proposal.jpg",
              ]}
            />

          <div className="flex flex-col items-center justify-center gap-12">
            <h2 className="text-center text-4xl md:text-5xl font-serif">
              Our Story in Numbers
            </h2>

            <div className="w-full max-w-lg flex flex-col gap-8 px-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex justify-between items-baseline border-b border-neutral-200 pb-4"
                >
                  <span className="font-sans text-xl text-muted-foreground flex gap-4 items-center">
                    <stat.Icon /> {stat.label}
                  </span>
                  <span className="text-4xl sm:text-5xl md:text-6xl font-serif">
                    {inView ? (
                      <CountUp
                        end={stat.value}
                        duration={2.5}
                        suffix={stat.suffix || ""}
                      />
                    ) : (
                      0
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </SectionWrapper>
    </div>
  );
};

export default EditorialStats;
