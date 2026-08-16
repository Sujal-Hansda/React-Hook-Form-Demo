import React from 'react'
import { useState } from 'react';
import {useForm} from 'react-hook-form' 

const Form = ({setUsers,setToggle}) => {

  let {register,handleSubmit,reset,formState:{errors}}= useForm({
    mode:"onChange"
  });

  console.log("errors:",errors);
  
  let formSubmit = (data)=>
  {
    console.log(data);
    setUsers(prev=>[...prev,data]);
    reset();
    setToggle(prev=>!prev)
  }
  

  return (
    <div className='flex items-center flex-col gap-3'>
      <h1 className='font-bold text-xl'>Create User</h1>
      <form  onSubmit={handleSubmit((formSubmit))}
      className='w-90 bg-black flex flex-col  border-2 border-white gap-3 p-4 rounded '>
        <input  {...register("name",{required:"Name is required",
          pattern:{
            value:/^[A-Za-z]+(?:\s[A-Za-z]+)*$/,
            message:"blank spaces are not allowed"
          }})} className='p-2 rounded outline-0 border border-white' type="text" placeholder='Name' />
        {errors.name && <p className='text-red-500'> {errors.name.message}</p>}
        <input  {...register("email",{
          required:"email is required",

          })} className='p-2 rounded outline-0 border border-white' type="email" placeholder='Email' />
        {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
        <input  {...register("mobile",{
          required:"mobile no is required",
          minLength:{
            value:10,
          message:"Mininmum 10 digits are required",
          },
          maxLength:{
            value:10,
            message:"Maximum 10 digitsare requiredn"
          }
          })} className='p-2 rounded outline-0 border border-white' type="number" placeholder='Mobile' />
        {errors.mobile && <p className='text-red-500'>{errors.mobile.message}</p>}
        <input  {...register("image",{required:"image url is required"})} className='p-2 rounded outline-0 border border-white' type="url" placeholder='Image' /> 
        {errors.image && <p className='text-red-500'>{errors.image.message}</p>}        <button className='text-white bg-blue-700 p-2 rounded-xl cursor pointer'>Add User</button>
      </form>
    </div>
  )
}

export default Form