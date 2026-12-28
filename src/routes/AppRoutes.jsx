import {lazy} from 'react'
import {Routes,Route,Navigate} from 'react-router-dom'
const Home=lazy(()=>import('../pages/Home'))
const WhoWeAre=lazy(()=>import('../pages/WhoWeAre'))
const OurTeam=lazy(()=>import('../pages/OurTeam'))
const MissionVision=lazy(()=>import('../pages/MissionVision'))
const WhyChooseUs=lazy(()=>import('../pages/WhyChooseUs'))
const Products=lazy(()=>import('../pages/Products'))
const ProductDetail=lazy(()=>import('../pages/ProductDetail'))
const Projects=lazy(()=>import('../pages/Projects'))
const ProjectDetail=lazy(()=>import('../pages/ProjectDetail'))
const Safety=lazy(()=>import('../pages/Safety'))
const OurProcess=lazy(()=>import('../pages/OurProcess'))
const Gallery=lazy(()=>import('../pages/Gallery'))
const InfrastructureRoads=lazy(()=>import('../pages/InfrastructureRoads'))
const Solutions=lazy(()=>import('../pages/Solutions'))
const Mining=lazy(()=>import('../pages/Mining'))
const Crushing=lazy(()=>import('../pages/Crushing'))
const ReadyMix=lazy(()=>import('../pages/ReadyMix'))
const Contact=lazy(()=>import('../pages/Contact'))
const GetQuote=lazy(()=>import('../pages/GetQuote'))
const PrivacyPolicy=lazy(()=>import('../pages/PrivacyPolicy'))
const Terms=lazy(()=>import('../pages/Terms'))
const RefundPolicy=lazy(()=>import('../pages/RefundPolicy'))
const CancellationPolicy=lazy(()=>import('../pages/CancellationPolicy'))
const ShippingPolicy=lazy(()=>import('../pages/ShippingPolicy'))
const CookiePolicy=lazy(()=>import('../pages/CookiePolicy'))
const NotFound=lazy(()=>import('../pages/NotFound'))
export default function AppRoutes({location}){return <Routes location={location}>
 <Route path="/" element={<Home/>}/>
 <Route path="/about/who-we-are" element={<WhoWeAre/>}/>
 <Route path="/about/our-team" element={<OurTeam/>}/>
 <Route path="/about/mission-vision" element={<MissionVision/>}/>
 <Route path="/about/why-choose-us" element={<WhyChooseUs/>}/>
 <Route path="/products" element={<Products/>}/>
 <Route path="/products/:slug" element={<ProductDetail/>}/>
 <Route path="/projects" element={<Projects/>}/>
 <Route path="/projects/:slug" element={<ProjectDetail/>}/>
 <Route path="/safety-sustainability" element={<Safety/>}/>
 <Route path="/process" element={<OurProcess/>}/>
 <Route path="/gallery" element={<Gallery/>}/>
 <Route path="/infrastructure-roads" element={<InfrastructureRoads/>}/>
 <Route path="/plant-facilities" element={<Navigate to="/gallery" replace/>}/>
 <Route path="/testing-quality" element={<Navigate to="/infrastructure-roads" replace/>}/>
 <Route path="/solutions" element={<Solutions/>}/>
 <Route path="/mining-quarrying" element={<Mining/>}/>
 <Route path="/crushing-screening-washing" element={<Crushing/>}/>
 <Route path="/ready-mix-concrete" element={<ReadyMix/>}/>
 <Route path="/contact" element={<Contact/>}/>
 <Route path="/get-a-quote" element={<GetQuote/>}/>
 <Route path="/privacy-policy" element={<PrivacyPolicy/>}/>
 <Route path="/terms" element={<Terms/>}/>
 <Route path="/refund-policy" element={<RefundPolicy/>}/>
 <Route path="/cancellation-policy" element={<CancellationPolicy/>}/>
 <Route path="/delivery-policy" element={<ShippingPolicy/>}/>
 <Route path="/cookie-policy" element={<CookiePolicy/>}/>
 <Route path="*" element={<NotFound/>}/>
</Routes>}