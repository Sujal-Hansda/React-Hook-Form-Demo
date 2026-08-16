import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='p-4 rounded  text-white flex items-center bg-black justify justify-between'>
    <div>
      <img className='rounded-full' width={50} src="https://static.vecteezy.com/system/resources/previews/008/302/421/large_2x/eps10-white-user-icon-or-logo-in-simple-flat-trendy-modern-style-isolated-on-black-background-free-vector.jpg" alt="" />
    </div>
      <div className='flex gap-6 font-semibold'>
        <p>Home</p>
        <p>About</p>
        <p>Contact</p>
      </div>
      <button onClick={()=>setToggle(prev=>!prev)} className='p-2 bg-blue-700 text-white  rounded cursor-pointer'>Create User</button>
    </div>
  )
}

export default Navbar