import {Link,useParams} from 'react-router-dom'
import {Page,Section,List} from '../components/common/Blocks'
import {products} from '../data/siteData'
import NotFound from './NotFound'
export default function ProductDetail(){const {slug}=useParams(),x=products.find(i=>i.slug===slug)
 if(!x)return <NotFound/>
 return <Page title={x.name} lead="Product details" text={x.text}>
 <Section title="Overview" text="Suitability depends on your structural design. Our engineers help select the mix." img={x.img}/>
 <Section title="Quality checks"><List items="Slump Test|Cube Compression Test|Mix Design Verification"/></Section>
 <div className="text-center"><Link to="/get-a-quote" className="btn">Get a Quote</Link></div></Page>}
