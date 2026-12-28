import {Page,Section,List,Gallery} from '../components/common/Blocks'
export default function PlantFacilities(){return <Page title="Plant and Facilities" lead="Modern and automated" text="Modern machinery and automated batching for consistent production.">
 <Section title="Batching plant" text="Computerized batching with digital weighing and moisture control." img="plant"/>
 <Section title="Plant features"><List items="Automatic Batching Plant|Digital Weighing System|Cement Silos|Moisture Control|Aggregate Storage|Transit Mixer Fleet|Concrete Pumps|In-house Laboratory|GPS Enabled Delivery"/></Section>
 <Section title="Concrete pumps" text="Stationary pumps and boom pumps for high-rise casting." img="pump" flip/>
 <Gallery images="silos mixer aggregate lab"/>
</Page>}
