import {Page,Section} from '../components/common/Blocks'
import {Grid,Card} from '../components/common/ui'
import {products} from '../data/siteData'
export default function Products(){return <Page title="Our Products" lead="Ready mix concrete range" text="M10 to M60, special concrete and aggregates. Higher grades on request.">
 {[['Concrete grades',products.slice(0,10)],['Special concrete',products.slice(10,17)],['Aggregates and sand',products.slice(17)]].map(([t,l])=><Section key={t} title={t}><Grid>{l.map(x=><Card key={x.slug} title={x.name} text={x.text} img={x.img} to={'/products/'+x.slug}/>)}</Grid></Section>)}
</Page>}
