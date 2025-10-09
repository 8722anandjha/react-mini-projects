import { useState } from 'react'

import Pokedex from './components/Pokedex/Pokedex'
import PokemonList from './components/PokemonList/PokemonList'
import CustomRoutes from './routes/CustomRoutes'
function App() {

  return (
    <>
    <div className='flex flex-col justify-center items-center  gap-5 mt-7 text-2xl '>
    <h1 className='font-bold text-3xl  tracking-[5px] underline '>Pokedex</h1>
    <CustomRoutes/>
    
   
    </div>
    </>
  )
}

export default App
