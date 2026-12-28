import {Link,useParams} from 'react-router-dom'
import {Page,Section,List} from '../components/common/Blocks'
import {projects} from '../data/siteData'
import NotFound from './NotFound'
export default function ProjectDetail(){const {slug}=useParams(),x=projects.find(i=>i.slug===slug)
 if(!x)return <NotFound/>
 return <Page title={x.name} lead="Project details" text={x.text}>
 <Section title="Overview" text="Demo entry. Location, grade, quantity and photos to be added." img={x.img}/>
 
 <div className="text-center"><Link to="/get-a-quote" className="btn">Get a Quote</Link></div></Page>}
