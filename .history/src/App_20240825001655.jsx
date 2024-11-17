import { useState } from 'react'
import Navbar from './components/Navbar'
import Manager from './components/Manager'
import 
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <Navbar/>

    <div className="min-h-[87vh]">
      <Manager/>
    </div>

    <Footer/>
     
    </>
  )
}

export default App
