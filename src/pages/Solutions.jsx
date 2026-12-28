import {Page,Section} from '../components/common/Blocks'
import {Smart} from '../components/common/ui'
export default function Solutions(){return <Page title="Our Solutions" lead="Concrete for every build" text="Residential, commercial, industrial and infrastructure.">
 <Smart/>
 <Section title="Residential" text="Foundations, slabs and columns for homes and apartments." img="app0"/>
 <Section title="Commercial" text="Offices, malls and complexes." img="app1" flip/>
 <Section title="Industrial" text="Plants, factories and warehouses." img="app2"/>
 <Section title="Infrastructure" text="Roads, bridges and flyovers." img="app4" flip/>
</Page>}
