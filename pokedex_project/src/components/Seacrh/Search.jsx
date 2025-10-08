import React from 'react'

const Search = () => {
  return (
    <div className='w-full flex justify-center  '>
    <input
     type="text" 
     placeholder='Pokemon-name' 
     className='border p-2 pl-3 w-full sm:w-96 md:w-[500px] lg:w-[600px] rounded-xl'/>
    </div>
  )
}

export default Search