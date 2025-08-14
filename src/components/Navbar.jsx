import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav className='bg-purple-200 flex justify-around p-2 items-center'>
        <div className='logo font-bold'>PassOp</div>
        <ul>
            <li>
                <a className='p-4 cursor-pointer ' href="/">Home</a>
                <a className='p-4 cursor-pointer ' href="/">About</a>
                <a className='p-4 cursor-pointer ' href="/">Contact Us</a>
                <a className='p-4 cursor-pointer ' href="/">Privacy</a>
            </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
