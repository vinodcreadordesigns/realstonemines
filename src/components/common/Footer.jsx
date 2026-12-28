import {useState} from 'react'
import {Link} from 'react-router-dom'
import {motion,useMotionValue,useSpring,useMotionTemplate,useReducedMotion} from 'framer-motion'
import {contact,social} from '../../data/siteData'
const navLinks=[['About Us','/about/who-we-are'],['Solutions','/solutions'],['Products','/products'],['Projects','/projects'],['Plant & Facilities','/plant-facilities'],['Contact Us','/contact']]
const legal=[['Privacy Policy','/privacy-policy'],['Terms & Conditions','/terms'],['Refund Policy','/refund-policy'],['Cancellation Policy','/cancellation-policy'],['Delivery Policy','/delivery-policy'],['Cookie Policy','/cookie-policy']]
const Col=({title,links})=><div><h3 className="!text-white text-lg mb-5">{title}</h3>{links.map(([n,u])=><Link key={u} to={u} className="block py-1.5 text-white/60 hover:text-white hover:translate-x-1 transition">{n}</Link>)}</div>

// Slow drifting gradient blobs
const blobs=[
 {pos:'-top-40 -left-32',color:'#3b82f6',x:[0,160,0],y:[0,80,0],time:18},
 {pos:'top-1/3 -right-40',color:'#94a3b8',x:[0,-180,0],y:[0,-60,0],time:22},
 {pos:'-bottom-52 left-1/3',color:'#1d4ed8',x:[0,120,-80,0],y:[0,-90,0,0],time:26}]

export default function Footer(){const [email,setEmail]=useState(''),[st,setSt]=useState('')
 const reduce=useReducedMotion()
 const mx=useMotionValue(300),my=useMotionValue(200)
 const x=useSpring(mx,{stiffness:120,damping:25}),y=useSpring(my,{stiffness:120,damping:25})
 const glow=useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(96,165,250,0.22), transparent 70%)`
 function move(e){if(reduce)return;const r=e.currentTarget.getBoundingClientRect();mx.set(e.clientX-r.left);my.set(e.clientY-r.top)}

 async function subscribe(e){e.preventDefault();const E=import.meta.env,details='Please send me updates: '+email
  if(!E.VITE_EMAILJS_SERVICE_ID){location.href=`mailto:${contact.email}?subject=Subscribe&body=${encodeURIComponent(details)}`;setSt('Press send in your email app to subscribe.');return}
  setSt('Sending…')
  try{const r=await fetch('https://api.emailjs.com/api/v1.0/email/send',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({service_id:E.VITE_EMAILJS_SERVICE_ID,template_id:E.VITE_EMAILJS_TEMPLATE_ID,user_id:E.VITE_EMAILJS_PUBLIC_KEY,template_params:{name:'Subscriber',email,details}})})
   if(!r.ok)throw 0;setSt('Request sent.');setEmail('')}catch{setSt('Not sent. Please try again.')}}
 const links=[['WhatsApp',`https://wa.me/${contact.wa}`],['Email',`mailto:${contact.email}`],['Call',`tel:+${contact.wa}`],...Object.entries(social).filter(([,u])=>u)]

 return <footer onPointerMove={move} className="relative isolate overflow-hidden bg-[#0d1117] text-white mt-20 pt-14 pb-5">
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
   {blobs.map(b=><motion.div key={b.pos} className={`absolute h-[30rem] w-[30rem] rounded-full opacity-25 ${b.pos}`} style={{background:`radial-gradient(circle, ${b.color}, transparent 70%)`}} animate={reduce?undefined:{x:b.x,y:b.y}} transition={{duration:b.time,repeat:Infinity,ease:'easeInOut'}}/>)}
   {!reduce&&<motion.div className="absolute inset-0" style={{background:glow}}/>}
  </div>
  <motion.div aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5" style={{backgroundImage:'linear-gradient(90deg,transparent,#60a5fa,#e2e8f0,#60a5fa,transparent)',backgroundSize:'200% 100%'}} animate={reduce?undefined:{backgroundPosition:['200% 0%','0% 0%']}} transition={{duration:6,repeat:Infinity,ease:'linear'}}/>

  <div className="wrap">
   <img src="/img/logo.png" alt="Real Stone" className="h-12 brightness-0 invert mb-10"/>
   <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr]"><Col title="Navigation" links={navLinks}/><Col title="Legal" links={legal}/>
    <div className="sm:col-span-2 lg:col-span-1 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md lg:p-8"><h3 className="!text-white text-2xl">Stay ahead with industry insights</h3>
     <form onSubmit={subscribe} className="flex border-b border-white/30 focus-within:border-white mt-6 pb-2 transition-colors"><input type="email" required aria-label="Your email" placeholder="Your Email" value={email} onChange={e=>setEmail(e.target.value)} className="flex-1 min-w-0 bg-transparent p-2"/><motion.button whileHover={{scale:1.08}} whileTap={{scale:0.95}} aria-label="Subscribe" className="rounded-xl bg-white/10 px-5 py-3 hover:bg-blue transition-colors">→</motion.button></form>
     <p role="status" className="text-sm mt-2">{st}</p><p className="text-sm text-white/60 mt-6">{contact.address}<br/>{contact.phone}</p></div></div>
   <div className="border-t border-white/20 mt-8 pt-5 flex flex-wrap justify-between gap-4 text-sm"><span>© {new Date().getFullYear()} Real Stone Mines Private Limited. All rights reserved.</span>
    <div className="flex flex-wrap gap-4">{links.map(([n,u])=><a key={n} href={u} target="_blank" rel="noreferrer" className="hover:text-steel">{n}</a>)}<button onClick={()=>dispatchEvent(new Event('cookie-settings'))} className="hover:text-steel">Cookie settings</button></div></div>
   <p className="mt-3 text-center text-sm text-white/60">Made by <span className="font-semibold text-white">Creador Designs</span></p>
  </div>
 </footer>}