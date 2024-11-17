import { useState } from 'react'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <Navbar/>

    <div className="min-h-[90vh] <div>
        <div className="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#a3e4a1_100%)]"></div>
      </div>">
      <Manager/>
    </div>

    <Footer/>
     
    </>
  )
}

export default App
