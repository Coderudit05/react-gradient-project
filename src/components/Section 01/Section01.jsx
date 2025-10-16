import React from 'react'
import Navbar from './Navbar'
import Page_1_Content from './Page_1_Content'

function Section01({ usersData }) {
  return (
    // give it gradient background
    <div className='h-screen w-full' style={{
      background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
      backgroundSize: '400% 400%',
      animation: 'gradient 15s ease infinite'
    }}>
      <Navbar/>
      <Page_1_Content usersData={usersData} />
    </div>
  )
}

export default Section01
