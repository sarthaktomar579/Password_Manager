import { useState } from 'react'
import Navbar from './components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>
     <div className="my ui">
         My UI
     </div>
        
    </>
  )
}

export default App
