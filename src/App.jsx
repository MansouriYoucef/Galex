import './App.css'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import FaqPage from './pages/FaqPage'
import HomePage from './pages/HomePage'
import MethodPage from './pages/MethodPage'
import PrivacyPage from './pages/PrivacyPage'
import ServicesPage from './pages/ServicesPage'

const pages = {
  '/': HomePage,
  '/services': ServicesPage,
  '/methode': MethodPage,
  '/a-propos': AboutPage,
  '/faq': FaqPage,
  '/contact': ContactPage,
  '/confidentialite': PrivacyPage,
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const Page = pages[path] ?? HomePage

  return <Page />
}
