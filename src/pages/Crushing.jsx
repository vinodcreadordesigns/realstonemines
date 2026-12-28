import {Page,Section,List,Gallery} from '../components/common/Blocks'
export default function Crushing(){return <Page title="Crushing, Screening and Washing" lead="Clean, graded material" text="Turning quarried stone into aggregates and M Sand.">
 <Section title="Crushing" text="Stone is reduced in stages to the required sizes." img="aggregate"/>
 <Section title="Screening and grading" text="Screens separate material into consistent size fractions." img="plant" flip/>
 <Section title="Washing" text="Washing removes dust and silt so cement paste bonds well."/>
 <Section title="Output"><List items="Graded Aggregates|Washed Aggregates|M Sand"/></Section>
 <Gallery images="aggregate lab plant silos"/>
</Page>}
