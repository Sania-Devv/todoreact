import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Practice from './map.jsx'
import { UserContext } from './useContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Practice/>
    <useContext/>
  </StrictMode>,
)
