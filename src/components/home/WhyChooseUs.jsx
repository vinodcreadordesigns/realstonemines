import { H } from "../common/ui";

export default function WhyChooseUs() {
  return (
    <section className="pt-16">
      <div className="wrap">
        <H>Built on Strength. Driven by Quality.</H>
      </div>
      <img
        src="/img/why-banner.png"
        alt="Real Stone plant and vehicles"
        loading="lazy"
        className="block w-full h-auto mt-8"
      />
    </section>
  );
}