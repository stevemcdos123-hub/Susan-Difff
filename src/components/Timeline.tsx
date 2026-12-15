import SectionWrapper from "./SectionWrapper";
import FadeInWrapper from "./FadeInWrapper";
import { Badge } from "./ui/badge";

const timelineEvents = [
  {
    year: "2026 Oct 02",
    title: "The First Meeting",
    description:
      "I first met her right outside the Entrance of Pashupatinath Temple",
    image:
      "First-Meet.webp", 
  },
  {
    year: "2026 Nov 26",
    title: "Our First Trip",
    description:
      "Had a Travel From Jhapa to Captial Kathmandu.",
    image:
      "First-Trip.webp", 
  },
  {
    year: "2026 Nov 22-23",
    title: "She Said Yes",
    description:
      "Confessed on 22nd but..........She came up with Love on 23rd This one needs a longer explanation",
    image:
      "title.jpg", 
  },
];

const Timeline = () => {
  return (
    <div id="timeline">
      <SectionWrapper wrapperClassName="bg-white">
        <section className=" flex flex-col gap-24">
          <FadeInWrapper>
            <h2 className="font-serif text-4xl md:text-5xl text-center">
              Timeline
            </h2>
          </FadeInWrapper>
          <div className="flex flex-col gap-20">
            {timelineEvents.map(({ year, title, description, image }, idx) => {
              const isEven = (idx + 1) % 2 == 0;

              return (
                <div
                  className={`flex flex-col md:flex-row gap-8 sm:gap-12 items-center text-center md:text-start ${
                    isEven ? "md:justify-end md:text-end" : ""
                  }`}
                >
                  <FadeInWrapper
                    className={`overflow-hidden aspect-square max-w-sm w-full p-4 shadow-2xl rounded-2xl ${
                      isEven ? "md:order-1 md:rotate-3" : "md:-rotate-3"
                    }`}
                  >
                    <img
                      className="object-cover w-full h-full rounded-2xl"
                      src={image}
                    />
                  </FadeInWrapper>

                  <FadeInWrapper
                    delay={0.2}
                    className={`flex flex-col gap-4 ${
                      isEven ? "md:items-end" : ""
                    }`}
                  >
                    <Badge
                      variant={"default"}
                      className="px-3 py-1 tracking-widest mx-auto md:mx-0"
                    >
                      {year}
                    </Badge>

                    <h3 className="text-3xl md:text-4xl font-serif">{title}</h3>
                    <p className="text-lg text-accent-foreground leading-relaxed max-w-md">
                      {description}
                    </p>
                  </FadeInWrapper>
                </div>
              );
            })}
          </div>
        </section>
      </SectionWrapper>
    </div>
  );
};

export default Timeline;
