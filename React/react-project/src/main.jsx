import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Counter from './Hooks/UseState/Counter' 
// import Score from './Hooks/UseState/Score' 

createRoot(document.getElementById('root')).render(<App />)
