import {useEffect} from 'react'
import {CTA} from '../components/common/ui'
import HeroSection from '../components/home/HeroSection'
import AboutSection from '../components/home/AboutSection'
import StatsSection from '../components/home/StatsSection'
import WhyChooseUs from '../components/home/WhyChooseUs'
import ExpertiseSection from '../components/home/ExpertiseSection'
import ProcessSection from '../components/home/ProcessSection'
import FeaturedProjects from '../components/home/FeaturedProjects'
import SolutionsSection from '../components/home/SolutionsSection'
import ClientMarquee from '../components/home/ClientMarquee'
import FAQSection from '../components/home/FAQSection'
export default function Home(){useEffect(()=>{document.title='Real Stone RMC | Ready Mix Concrete, Sangli'},[])
 return <><HeroSection/><AboutSection/><StatsSection/><WhyChooseUs/><ExpertiseSection/><ProcessSection/><FeaturedProjects/><SolutionsSection/><ClientMarquee/><FAQSection/><CTA/></>}
