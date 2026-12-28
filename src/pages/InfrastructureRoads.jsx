import { Page, Section, List } from "../components/common/Blocks";
export default function TestingQuality() {
  return (
    <Page
      title="Testing and Quality"
      lead="Quality you can trust"
      text="Every cubic metre of concrete undergoes rigorous quality checks."
    >
      <Section
        title="Laboratory"
        text="Quality is monitored from raw material procurement to final delivery."
        img="lab"
      />
      <Section title="Tests we run">
        <List items="Slump Test|Cube Compression Test|Cement Testing|Aggregate Testing|Water Quality Testing|Mix Design Verification" />
      </Section>
      <Section title="Standards followed">
        <List items="IS 456|IS 10262|IS 383|IS 1199|IS 516" />
      </Section>
    </Page>
  );
}
