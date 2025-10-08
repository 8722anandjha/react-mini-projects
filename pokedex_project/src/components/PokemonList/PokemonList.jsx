import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Pokemon from '../Pokemon/Pokemon';
const PokemonList = () => {
    const [pokemonList, setPokemonList] = useState([]);
    const [isLoading,setIsLoading] =useState(true)
const POCEDEX_URL = "https://pokeapi.co/api/v2/pokemon"
    async function downloadPokemon() {
        const response= await axios.get(POCEDEX_URL) // This downloads list of 20 pokemons

        const pokemonResult = response.data.results; // we get the array of result

        // iterating over the array of pokemons, and using their url, to create an array of promise
        // that will download those 20 pokemons
        const pokemonResultPromise = pokemonResult.map((pokemon)=> axios.get(pokemon.url))
        
        // Passing that promise array to axios.all
        const pokemonData= await axios.all(pokemonResultPromise)
        // console.log(pokemonData)
        

        //now iterate on the data of each pokemons, and extract id, name, image, types
        
       const res =  pokemonData.map((pokeData)=>{
            const pokemon = pokeData.data;
            return {
                id:pokemon.id,
                name: pokemon.name,
                image: (pokemon.sprites.other)? pokemon.sprites.other.dream_world.front_default: pokemon.sprites.front_shiny,
                types: pokemon.types,
            }
        });
        console.log(res)
        setPokemonList(res)
        setIsLoading(false)
    }

    useEffect(()=>{
        downloadPokemon()

    },[])
  return (
    <>
        <div className='flex flex-col items-center mt-7 text-2xl bg-amber-300 w-full'>
          <div>PokemonList</div>
          <div className=' w-full flex flex-wrap  '>   
           {(isLoading)? 'Loading...':
            pokemonList.map((p)=><Pokemon name={p.name} image={p.image} key={p.id} className='h-2xl w-2xl bg-red-600 ' />)}
          </div>
        </div>
    </>
  )
}

export default PokemonList