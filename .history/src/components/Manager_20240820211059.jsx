import React from 'react'

const Manager = () => {
  return (
    <>

    <div>
      <div class="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#63e_100%)]"></div>
    </div>

    <div className="container mx-auto bg-slate-800 max-w-4xl">

        <h1>PassOP</h1>
        <p>Your own Password Manager</p>

        <div className="text-white flex flex-col p-4">
            <input className='rounded-full' type="text" />
            <div className="flex">
                <input type="text" />
                <input type="text" />
            </div>
        </div>


    </div>

    </>
  )
}

export default Manager
