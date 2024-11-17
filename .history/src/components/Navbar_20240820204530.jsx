import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-purple-200 flex justify-between items-center px-4 h-14'>

        <div className="logo font-bold">
            <ul>
                <li className='flex gap-4'>
                    <a className='' href="#">Home</a>
                    <a className=''href="#">About</a>
                    <a className=''href="#">Contact</a>
                </li>
            </ul>
        </div>
      
    </nav>
  )
}

export default Navbar
