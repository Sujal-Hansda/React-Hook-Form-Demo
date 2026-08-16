import React from 'react'

const UserCard = ({user}) => {
  return (
    <div className=' p-4 border border-white rounded text-white bg-black flex flex-col gap-2'>
      <div className='h-40 w-40'>
        <img className='rounded-xl h-full object-cover w-full' 
         src={user.image}
          alt="" />
      </div>
      <div className='flex flex-col gap-1'>
        <h1>{user.name}</h1>
        <p className='text-sm'>{user.email}</p>
        <p className='text-sm'>{user.contact}</p>
      </div>
      <div className='flex justify-between w-full gap-4'>
        <button className='text-white bg-yellow-700 py-2 px-3 rounded'>Update</button>
        <button className='text-white bg-red-700 py-2 px-3 rounded'>Delete</button>
      </div>
    </div>
  )
}

export default UserCard