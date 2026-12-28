import {Page,Section} from '../components/common/Blocks'
import {Grid,Card,FAQ} from '../components/common/ui'
import {apps,faqs} from '../data/siteData'
export default function ReadyMix(){return <Page title="Ready Mix Concrete" lead="Just in time, every time" text="Computerized batching, tested mixes and GPS enabled delivery.">
 <Section title="Delivery" text="A transit mixer fleet, stationary pumps and boom pumps, with regular maintenance." img="mixer"/>
 <Section title="Where our concrete is used"><Grid>{apps.map((a,i)=><Card key={a} title={a} img={'app'+i}/>)}</Grid></Section>
 <Section title="Questions"><FAQ items={faqs}/></Section>
</Page>}
