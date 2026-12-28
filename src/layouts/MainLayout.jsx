import Header from '../components/common/Header'
import Footer from '../components/common/Footer'
import FloatingButtons from '../components/common/FloatingButtons'
import CookiePopup from '../components/common/CookiePopup'
export default function MainLayout({children}){return <><div className="wm" aria-hidden/><Header/><main className="min-h-screen overflow-x-clip">{children}</main><Footer/><FloatingButtons/><CookiePopup/></>}
