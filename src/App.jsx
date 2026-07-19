import { useState } from 'react'
import './App.css'
import Headers from './component/header'
import Hero from './component/hero'
import Fleet from './component/Fleet'
import About from './component/about'
import Footer from './component/Footer'
// import Services from './component/service'
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Headers/>
    <Hero/>
    <About/>
    <Fleet/>
    <Footer/>

    {/* <Services/> */}
    </>
  )
}

export default App
