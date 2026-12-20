import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/variables.css'
import './styles/global.css'
import './styles/page-components.css'
import './styles/responsive.css'
import './styles/services.css'
import './styles/home.css'
import './styles/brand.css'
import './styles/fullscreen-banners.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter><App /></BrowserRouter>
  </React.StrictMode>,
)
import './styles/responsive-fixes.css'
