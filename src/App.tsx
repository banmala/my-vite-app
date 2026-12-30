import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/AboutUs'
import Contact from './pages/ContactUs'
import MainLayout from './layouts/MainLayout'
import Services from './pages/Services'

function App() {
  return (
     <BrowserRouter>
        <Routes >
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/service" element = {<Services />}/>
            </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App
