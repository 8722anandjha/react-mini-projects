import React from 'react'

const Pokemon = ({name ,image}) => {
  return (
    <div className=' border m-2 p- flex flex-col justify-center items-center bg-red-600 hover:bg-red-400 cursor-pointer'>
        <div className='text-white font-medium tracking-widest p-2 '>{name}</div>
        <div><img src={image} className='h-60 w-60 p-2'/></div>
    </div>
  )
}

export default Pokemon