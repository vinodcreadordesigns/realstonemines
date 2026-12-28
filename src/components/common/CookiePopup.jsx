import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
import {AnimatePresence,motion} from 'framer-motion'
const read=()=>{try{return localStorage.getItem('cookies')}catch{return null}}
export default function CookiePopup(){const [show,setShow]=useState(()=>!read())
 useEffect(()=>{const f=()=>setShow(true);addEventListener('cookie-settings',f);return()=>removeEventListener('cookie-settings',f)},[])
 const save=v=>{try{localStorage.setItem('cookies',v)}catch{}setShow(false);dispatchEvent(new Event('cookie-saved'))}
 return <AnimatePresence>{show&&<motion.div role="dialog" aria-label="Cookie choice" initial={{y:120,opacity:0}} animate={{y:0,opacity:1}} exit={{y:120,opacity:0}} className="fixed z-[60] bottom-4 inset-x-4 md:right-auto md:max-w-md rounded-3xl bg-white border border-mist shadow-2xl p-6">
  <h2 className="grad text-xl">We use cookies</h2><p className="text-sm mt-2">We save your choice in your browser. Optional cookies load the Google map. <Link to="/cookie-policy" className="text-blue underline">Cookie Policy</Link></p>
  <div className="flex flex-wrap gap-3 mt-4"><button className="btn !py-2" onClick={()=>save('all')}>Accept all</button><button className="btn btn2 !py-2" onClick={()=>save('necessary')}>Necessary only</button></div></motion.div>}</AnimatePresence>}
