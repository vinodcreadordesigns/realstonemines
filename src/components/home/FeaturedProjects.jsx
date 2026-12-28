import {Link} from 'react-router-dom'
import {Card,Grid,H} from '../common/ui'
import {projects} from '../../data/siteData'
export default function FeaturedProjects(){return <section className="wrap py-10"><H>Featured projects</H><Grid>{projects.slice(0,3).map(x=><Card key={x.slug} title={x.name} text={x.cat+' · Location to be added'} img={x.img} demo to={'/projects/'+x.slug}/>)}</Grid><Link to="/projects" className="btn mt-6">View All Projects</Link></section>}
