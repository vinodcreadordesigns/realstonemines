import { Page, Section, List } from "../components/common/Blocks";

export default function MissionVision() {
  return (
    <Page
      title="Mission and Vision"
      lead="Where we are heading"
      text="Advanced concrete technology for a stronger tomorrow."
    >
      {/* Small images, shown without cropping */}
      <div className="[&_img]:!mx-auto [&_img]:!aspect-auto [&_img]:!h-auto [&_img]:!w-full [&_img]:!max-w-sm">
        <Section
          title="Our vision"
          text="The fast-developing economy of Maharashtra is experiencing increased urbanization and rapid infrastructural development. This will require the introduction of advanced concrete technology to build a stronger tomorrow. Our vision is to bring the most advanced concrete technology to the Maharashtra market and make smart concrete solutions accessible throughout India."
          img="plant"
        />

        <Section
          title="Our mission"
          text="Our mission is to deliver consistent, high-quality concrete and aggregates on time, for projects of every size. We aim to do this through modern batching technology, carefully selected raw materials and strict quality control, while giving our customers clear technical support and working towards more sustainable manufacturing."
          img="pour"
          flip
        />
      </div>

      <Section title="Our commitment">
        <List items="Quality First|Timely Delivery|Customer Satisfaction|Sustainable Manufacturing|Technical Excellence" />
      </Section>
    </Page>
  );
}