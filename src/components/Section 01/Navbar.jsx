import React from 'react'

function Navbar() {
  return (
    <div className='w-full h-[10%] flex items-center justify-between p-2 uppercase'>
      <h4 className='font-bold rounded-full cursor-pointer px-4 py-1' style={{
        background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite',
        color: 'white'
      }}>Targete Audience</h4>
      <button className='font-bold rounded-full cursor-pointer tracking-widest px-6 py-1 hover:opacity-90' style={{
        background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite',
        color: 'white'
      }}>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
