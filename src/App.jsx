import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Hero from './components/hero'
import Product from './components/product'
import Service from './components/Service'
import Help from './components/Help'
import Popular from './components/Popular'
import Blog from './components/Blog'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <Hero/>
    <Product/>
    <Service/>
    <Help/>
    <Popular/>
    <Blog/>

    <Footer/>
      
    </>
  )
}

export default App
