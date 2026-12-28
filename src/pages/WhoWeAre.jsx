import { Page, Section } from "../components/common/Blocks";
import { Reveal, H } from "../components/common/ui";

const badges = [
  { text: "Modern Batching", pos: "left-0 top-10" },
  { text: "Premium Materials", pos: "right-0 top-1/2" },
  { text: "Strict Quality Control", pos: "left-2 bottom-4" },
];

export default function WhoWeAre() {
  return (
    <Page
      title="Who We Are"
      lead="From stone to structure"
      text="Real Stone RMC is a trusted manufacturer of Ready Mix Concrete, delivering consistent quality, superior strength, and dependable service for every construction project."
    >
      {/* Graphic design section */}
      <section className="wrap py-16 overflow-hidden">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <Reveal x={-50}>
            <div className="w-16 h-1.5 rounded-full bg-blue mb-4" />
            <H>Quality you can rely on</H>
            <p className="text-lg">
              With modern batching technology, premium raw materials, and strict
              quality control, we supply concrete that meets national and
              international standards.
            </p>
          </Reveal>

          <Reveal x={50}>
            <div className="relative isolate mx-auto w-full max-w-lg aspect-square flex items-center justify-center">
              {/* Background shapes */}
              <div className="absolute inset-[8%] -z-10 rounded-full bg-gradient-to-br from-mist via-sky-100 to-sky-200" />
              <div className="absolute right-0 top-0 -z-10 w-28 h-28 bg-[radial-gradient(#0b5c8e_2px,transparent_2px)] [background-size:14px_14px] opacity-40" />
              <div className="absolute left-4 bottom-16 -z-10 w-24 h-24 rotate-12 rounded-2xl bg-blue opacity-15" />

              <img
                src="/img/team.webp"
                alt="Real Stone RMC team and machinery"
                loading="lazy"
                className="w-[85%] h-[85%] object-contain mix-blend-multiply transition duration-500 hover:scale-105"
              />

              {/* Floating badges */}
              {badges.map((b) => (
                <span
                  key={b.text}
                  className={`absolute ${b.pos} flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs sm:text-sm font-bold text-ink shadow-lg`}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-blue" />
                  {b.text}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Second section */}
      <div className="[&_img]:!mx-auto [&_img]:!aspect-auto [&_img]:!h-auto [&_img]:!w-full [&_img]:!max-w-sm">
        <Section
          title="Built for every project"
          text="Whether it's a residential building, commercial complex, industrial facility, bridge, road, or mega infrastructure project, Real Stone RMC delivers concrete engineered for long-lasting performance."
          img="plant"
          flip
        />
      </div>
    </Page>
  );
}