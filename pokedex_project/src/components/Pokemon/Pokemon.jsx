import React from 'react'
import { Link } from 'react-router-dom'

const Pokemon = ({name ,image,id}) => {
  return (
    <div className=' border m-2 p-  bg-red-600 hover:bg-red-400  cursor-pointer'>
       <Link to={`/pokemon/${id}`} className='flex flex-col justify-center items-center'>
        <div className='text-yellow-300 hover:text-amber-50 font-medium tracking-widest p-2 underline'>{name}</div>
        <div><img src={image} className='h-60 w-60 p-2'/>
        </div>
       </Link>
       
    </div>
  )
}

export default Pokemon