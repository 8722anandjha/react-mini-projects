import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Pokemon from '../Pokemon/Pokemon';
import PokemonDetails from '../PokemonDetails/PokemonDetails';
const PokemonList = () => {
    // const [pokemonList, setPokemonList] = useState([]);
    // const [isLoading,setIsLoading] =useState(true)
    // const [pokedexUrl , setPokeydexUrl] = useState("https://pokeapi.co/api/v2/pokemon")
    // const [nextUrl, setNextUrl] = useState('')
    // const [prevUrl, setPrevUrl] = useState('')
        

    const [pokemonListState, setPokemonListState] = useState({
      pokemonList: [],
      isLoading: true,
      pokedexUrl: "https://pokeapi.co/api/v2/pokemon",
      nextUrl: '',
      prevUrl: ''
    })

        async function downloadPokemon() {
            setPokemonListState(prev=>({...prev , isLoading:true}));
            const response= await axios.get(pokemonListState.pokedexUrl) // This downloads list of 20 pokemons

            const pokemonResult = response.data.results; // we get the array of result

            setPokemonListState((prev)=>({
              ...prev,
              nextUrl:response.data.next ,
              prevUrl:response.data.previous}))

        // iterating over the array of pokemons, and using their url, to create an array of promise
        // that will download those 20 pokemons

            const pokemonResultPromise = pokemonResult.map((pokemon)=> axios.get(pokemon.url))
        
        // Passing that promise array to axios.all
            const pokemonData= await axios.all(pokemonResultPromise)

        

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

        setPokemonListState((prev)=>({
          ...prev, 
          pokemonList:res , 
          isLoading:false}))
        
    }

    useEffect(()=>{
        downloadPokemon()

    },[pokemonListState.pokedexUrl])
  return (
    <>
        <div className='flex flex-col  items-center mt-7 text-2xl  w-full'>
          <div className='p-2 text-3xl font-semibold text-black'>PokemonList</div>
          <div className=' w-full flex flex-wrap justify-center'>   
           {(pokemonListState.isLoading)? 'Loading...':
            pokemonListState.pokemonList.map((p)=><Pokemon name={p.name} image={p.image} key={p.id} id={p.id} className='h-2xl w-2xl bg-red-600 ' />)}
          </div>
          <div className='flex justify-center gap-5 my-5'>
            <button className='bg-amber-700 p-2 rounded w-30 cursor-pointer' disabled={pokemonListState.prevUrl== null} onClick={()=> {
              const urlToSet= pokemonListState.prevUrl;
              setPokemonListState({...pokemonListState, pokedexUrl: urlToSet})}}>Previous</button>

            <button className='bg-amber-700 p-2 rounded w-30 cursor-pointer' disabled={pokemonListState.nextUrl== null} onClick={()=> {
              const urlToSet= pokemonListState.nextUrl;
              setPokemonListState({...pokemonListState,pokedexUrl: urlToSet})}}>Next</button>
          </div>
          
      
        </div>
    </>
  )
}

export default PokemonList