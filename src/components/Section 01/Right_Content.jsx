import React from 'react'
import RightContentCard from './RightContentCard'

function Right_Content({ usersData }) {
  return (
    <div className='h-full w-full p-4 flex gap-4 overflow-x-auto scrollbar-hide'>
      {
        usersData.map((user,idx)=>(
            <RightContentCard key={idx} user={user} />
        ))
      }
     
    </div>
  )
}

export default Right_Content
