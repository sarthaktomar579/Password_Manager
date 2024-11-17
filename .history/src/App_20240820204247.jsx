import { useState } from 'react'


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
