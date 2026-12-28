import {Page,Section,List,Gallery} from '../components/common/Blocks'
export default function Mining(){return <Page title="Mining and Quarrying" lead="Strength starts at the source" text="Planned extraction of stone for crushing and aggregates.">
 <Section title="Quarry operations" text="Controlled extraction and movement of stone to the crusher." img="aggregate"/>
 <Section title="Material handling"><List items="Extraction|Loading|Haulage|Stockpiling"/></Section>
 <Section title="Responsible mining" text="Protective equipment, safety checks and dust suppression." img="safety" flip/>
 <Gallery images="aggregate silos plant team"/>
</Page>}
