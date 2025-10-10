
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CgSearchLoading } from "react-icons/cg";
import { Link } from 'react-router-dom';
import usePokemonDetails from '../../hooks/usePokemonDetails';

const PokemonDetails = ({pokemonName}) => {
    const {id} =useParams()
    const [isLoading, setIsLoading]= useState(true)
    const [pokemon] = usePokemonDetails(id,pokemonName);
   
  return (

    <div className='w-full flex flex-col items-center gap-2'>

        <img src={pokemon.image} className='h-60 w-60'/>
        <div className='font-medium'>
            <div className='tracking-wider  text-2xl font-bold'><span className='tracking-[0.5rem] '>{pokemon.name}</span></div>
            <div>Height: {pokemon.height} </div>
            <div>Weight: {pokemon.weight}</div>
            <div>
                { pokemon.types &&pokemon.types.map((t,index)=> <div key={t+ index}>type: {t}</div>)}
            </div>
        </div>
        {
            pokemon.types && pokemon.similarPokemons &&
            <div className=' flex flex-col items-center'>
                <span className='underline '>more {pokemon.types[0]} type pokemons</span>
                <ul className='flex flex-col w-full  pl-20'>
                    {pokemon.similarPokemons.map((p)=><li key={p.pokemon.id} className='list-disc'>{p.pokemon.name}</li>)}
                </ul>
            </div>
        }
        <Link to='/' className='mt-5'>
        <button className='h-10 w-20 px-1 mb-10 bg-amber-600 cursor-pointer hover:bg-amber-800 border rounded'>Home</button>
        </Link>
    </div>
  )
}

export default PokemonDetails