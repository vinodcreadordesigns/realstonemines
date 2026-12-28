import React,{Suspense,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter,useLocation} from 'react-router-dom'
import {AnimatePresence,motion,MotionConfig} from 'framer-motion'
import Layout from './layouts/MainLayout'
import AppRoutes from './routes/AppRoutes'
import './index.css'
function App(){const l=useLocation()
 useEffect(()=>{window.scrollTo(0,0)},[l.pathname])
 return <Layout><AnimatePresence mode="wait"><motion.div key={l.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
  <Suspense fallback={<div className="h-screen grid place-items-center text-steel">Loading…</div>}>
  <AppRoutes location={l}/>
  </Suspense></motion.div></AnimatePresence></Layout>}
createRoot(document.getElementById('root')).render(<BrowserRouter><MotionConfig reducedMotion="user"><App/></MotionConfig></BrowserRouter>)
