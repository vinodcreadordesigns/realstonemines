import {useEffect,useState} from 'react'
import {contact} from '../../data/siteData'
export default function FloatingButtons(){const [top,setTop]=useState(false)
 useEffect(()=>{const f=()=>setTop(scrollY>600);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
 return <>
 <a href={`https://wa.me/${contact.wa}?text=${encodeURIComponent('Hello Real Stone, I need a concrete quote.')}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed z-50 bottom-5 right-5 rounded-full bg-[#1faa53] text-white font-bold px-5 py-3 shadow-lg hover:scale-105 transition">WhatsApp</a>
 {top&&<button onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top" className="fixed z-50 bottom-5 left-5 w-11 h-11 rounded-full bg-deep text-white">↑</button>}
</>}
