import React from 'react'
import Left_Content from './Left_Content'
import Right_Content from './Right_Content'

function Page_1_Content({ usersData }) {
  return (
    <div className='w-full h-[90%] flex'>
        <Left_Content />
        <Right_Content usersData={usersData} />
    </div>
  )
}

export default Page_1_Content
