import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { ThemeProvider } from './context/ThemeContext'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Booking from './pages/Booking'
import ServiceCatalog from './pages/ServiceCatalog'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ThemeProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/services/men" element={<ServiceCatalog audience="men"/>}/>
          <Route path="/services/women" element={<ServiceCatalog audience="women"/>}/>
          <Route path="/gallery" element={<Gallery/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/booking" element={<Booking/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </Layout>
    </ThemeProvider>
  )
}
