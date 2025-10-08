import React from 'react'
import Search from '../Seacrh/Search'

const Pokedex = () => {
  return (
    <div className='flex flex-col justify-center items-center  gap-5 mt-7 text-2xl '>
        <h1 className='font-bold text-3xl  tracking-[5px]'>Pokedex</h1>
        <Search/>
    </div>
  )
}

export default Pokedex