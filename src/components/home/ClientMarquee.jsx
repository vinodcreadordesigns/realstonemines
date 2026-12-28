import { sectors } from "../../data/siteData";
import { Reveal } from "../common/ui";
export default function ClientMarquee() {
  return (
    <section className="wrap py-10 text-center">
      <div className="grid md:grid-cols-2 items-center">
        <img
          src="/img/builder.webp"
          alt="Builder giving a thumbs up"
          loading="lazy"
          className="max-h-80 mx-auto"
        />
        <Reveal x={60}>
          <h2 className="font-cond grad text-6xl md:text-8xl">
            TRUSTED BY BUILDERS
          </h2>
        </Reveal>
      </div>
      <p className="bg-steel text-white font-cond font-bold text-xl py-2">
        Real Stone RMC proudly supplies concrete for:
      </p>
      <div className="overflow-hidden py-5">
        <div className="marquee flex w-max">
          {[...sectors, ...sectors].map((s, i) => (
            <span key={i} className="px-8 font-head text-xl text-grey">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
