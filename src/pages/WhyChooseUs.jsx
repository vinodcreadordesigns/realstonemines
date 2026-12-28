import { Page } from "../components/common/Blocks";

const src = (name) => `/img/why/${name}.webp`;

const CARDS = [
  { img: "plant", title: "Modern Fully Automated Plant", text: "Computerized batching ensures every mix is accurate." },
  { img: "delivery", title: "Fast Delivery", text: "Fleet of transit mixers ensures on-time supply." },
  { img: "quality", title: "Consistent Quality", text: "Every batch is tested before dispatch." },
  { img: "materials", title: "Premium Raw Materials", text: "High-quality cement, graded aggregates, clean sand and treated water." },
  { img: "support", title: "Expert Technical Support", text: "Qualified engineers assist in selecting the right concrete mix.", span: "sm:col-span-2 lg:col-span-1" },
  { img: "cost", title: "Cost Effective", text: "Reduced material wastage and improved construction efficiency.", span: "sm:col-span-2", fit: "object-contain bg-[#1b1d1f]" },
];

const TESTS = [
  "Slump Test",
  "Cube Compression Test",
  "Cement Testing",
  "Aggregate Testing",
  "Water Quality Testing",
  "Mix Design Verification",
];

export default function WhyChooseUs() {
  return (
    <Page
      title="Why Choose Us"
      lead="Built on strength, driven by quality"
      text="The Real Stone difference for builders and contractors."
    >
      {/* Photo grid */}
      <section className="wrap py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <div className="overflow-hidden sm:col-span-2">
            <img src={src("team")} alt="Real Stone team at the plant" className="h-full w-full object-cover" />
          </div>

          {CARDS.map((c) => (
            <article key={c.img} className={`group flex flex-col overflow-hidden bg-neutral-100 ${c.span || ""}`}>
              <div className="h-52 overflow-hidden">
                <img
                  src={src(c.img)}
                  alt=""
                  loading="lazy"
                  className={`h-full w-full transition duration-500 group-hover:scale-105 ${c.fit || "object-cover"}`}
                />
              </div>
              <div className="flex-1 px-4 py-4 text-center">
                <h3 className="text-xl font-bold text-neutral-900 md:text-2xl">{c.title}</h3>
                <p className="mx-auto mt-1 max-w-md text-lg leading-snug text-neutral-700">{c.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Quality banner */}
      <section className="wrap py-10">
        <figure className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl">
          <img src={src("trust")} alt="Quality badge with five stars held in an open hand" loading="lazy" className="w-full" />
          <figcaption
            className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 pb-5 pt-16 text-center text-3xl font-bold text-white md:text-5xl"
           
          >
            Quality you can trust
          </figcaption>
        </figure>
      </section>

      {/* Laboratory testing */}
      <section className="wrap py-10">
        <div className="grid overflow-hidden rounded-3xl bg-neutral-100 md:grid-cols-[1.35fr_1fr]">
          <img
            src={src("lab")}
            alt="Concrete cube on a compression testing machine"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="flex flex-col justify-center p-6 lg:p-12">
            <h2 className="text-2xl font-bold text-neutral-900 md:text-3xl">Laboratory Testing</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-lg text-neutral-700 md:text-xl">
              {TESTS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Page>
  );
}