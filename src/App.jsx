import React, { useState } from 'react'
import Navbar from './components/Navbar'
import UserCard from './components/UserCard'
import Form from './components/Form'

const App = () => {

  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([])



  return (
    <div className='p-3 bg-black text-white h-screen flex flex-col gap-4'>
      <Navbar setToggle={setToggle}/>  
    {
      toggle?
      <div className='flex gap-4'>
      {
        users.map((elem)=>{
          return <UserCard user={elem}/>
        })
      }
      </div>:      <div className='h-[70%] flex justify-center items'>
        <Form setUsers={setUsers} setToggle={setToggle}/>
      </div>
    } 




    </div>
  )
}

export default App