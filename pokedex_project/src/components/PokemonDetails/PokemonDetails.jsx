import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CgSearchLoading } from "react-icons/cg";

const PokemonDetails = ({pokemonName}) => {
    const {id} = useParams();
    const [pokemon , setPokemon] =useState({})
    const [isLoading, setIsLoading]= useState(true)
    
    const  downloadParams= async()=>{
        const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`)
        setIsLoading(false)
        setPokemon({
            name: response.data.name,
            Image: response.data.sprites.other.dream_world.front_default,
            weight: response.data.weight,
            height: response.data.height,
            types:response.data.types.map((t)=>t.type.name)
        })

    }

    useEffect(()=>{
        downloadParams()
    },[])
  return (
    <div className='w-full flex flex-col items-center gap-2'>
        <h1 >{isLoading? <CgSearchLoading className='h-10 w-10'/>: ""}</h1>
        <img src={pokemon.Image} className='h-60 w-60'/>
        <div className='font-medium'>
            <div className='tracking-wider  text-2xl font-bold'>name: <span className='tracking-[0.5rem] '>{pokemon.name}</span></div>
            <div>Height: {pokemon.height} </div>
            <div>Weight: {pokemon.weight}</div>
            <div>
                { pokemon.types?.map((t)=> <div key={id}>type: {t}</div>)}
            </div>
        </div>
    </div>
  )
}

export default PokemonDetails