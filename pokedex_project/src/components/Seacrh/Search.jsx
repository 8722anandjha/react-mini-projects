import React from 'react'
import Pokedex from '../Pokedex/Pokedex'

const Search = () => {
  return (
    <div className='w-full flex justify-center  '>
    <input
     type="text" 
     placeholder='Pokemon-name' 
     className='border bg-amber-400 p-2 text-black pl-3 w-full sm:w-96 md:w-[500px] lg:w-[600px] rounded-xl hover:bg-amber-100 '/>
    </div>
  )
}

export default Search