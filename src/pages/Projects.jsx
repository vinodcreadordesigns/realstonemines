import {Page,Section,List} from '../components/common/Blocks'
import {useState} from 'react'
import {Grid,Card} from '../components/common/ui'
import {projects,sectors} from '../data/siteData'
export default function Projects(){const [f,setF]=useState('All');return <Page title="Projects and Clients" lead="Trusted by builders" text="Project entries marked Demo are samples.">
 <section className="wrap py-6"><div className="flex flex-wrap justify-center gap-2 mb-8">{['All','Residential','Commercial','Industrial','Infrastructure'].map(c=><button key={c} onClick={()=>setF(c)} className={'btn !py-2 '+(f===c?'':'btn2')}>{c}</button>)}</div><Grid>{projects.filter(x=>f==='All'||x.cat===f).map(x=><Card key={x.slug} title={x.name} text={x.text} img={x.img} demo to={'/projects/'+x.slug}/>)}</Grid></section>
 <Section title="We supply concrete for"><List items={sectors.join('|')}/></Section>
</Page>}
