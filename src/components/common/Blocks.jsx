import { useEffect } from "react";
import { Reveal, H, CTA } from "./ui";
export const Intro = ({ lead, title, text }) => (
  <header className="wrap pt-14 pb-6 text-center">
    <Reveal>
      <p className="text-lg text-ink">{lead}</p>
      <h1 className="grad text-4xl md:text-6xl mt-4">{title}</h1>
      {text && <p className="max-w-3xl mx-auto mt-5 text-lg">{text}</p>}
    </Reveal>
  </header>
);
export function Page({ title, lead, text, cta = true, children }) {
  useEffect(() => {
    document.title = title + " | Real Stone";
    document.querySelector("meta[name=description]").content = text || lead;
  }, [title]);
  return (
    <>
      <Intro title={title} lead={lead} text={text} />
      {children}
      {cta && <CTA />}
    </>
  );
}
export const Section = ({ title, text, img, flip, children }) => (
  <section className="wrap py-10">
    {img ? (
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <Reveal x={-50}>
          <H>{title}</H>
          <p className="text-lg">{text}</p>
        </Reveal>
        <Reveal x={50} className={flip ? "md:order-first" : ""}>
          <img
            src={`/img/${img}.webp`}
            alt={title}
            loading="lazy"
            className="w-full h-80 object-cover rounded-3xl"
          />
        </Reveal>
      </div>
    ) : (
      <>
        <H>{title}</H>
        {text && <p className="max-w-3xl text-lg mb-6">{text}</p>}
      </>
    )}
    {children}
  </section>
);
export const List = ({ items }) => (
  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mt-4">
    {items.split("|").map((t, i) => (
      <li key={t}>
        <Reveal d={i * 0.05}>
          <div className="rounded-xl bg-mist border-l-4 border-blue p-4 font-bold text-ink transition hover:-translate-y-1 hover:shadow-lg">
            {t}
          </div>
        </Reveal>
      </li>
    ))}
  </ul>
);
export const Gallery = ({ images }) => (
  <Section title="Gallery">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {images.split(" ").map((i) => (
        <div key={i} className="overflow-hidden rounded-2xl">
          <img
            src={`/img/${i}.webp`}
            alt="Real Stone brochure view"
            loading="lazy"
            className="h-48 w-full object-cover transition duration-500 hover:scale-110"
          />
        </div>
      ))}
    </div>
  </Section>
);
