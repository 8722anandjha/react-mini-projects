import Pokemon from '../Pokemon/Pokemon.jsx'
import PokemonDetails from '../PokemonDetails/PokemonDetails';
import usePokemonList from '../../hooks/usePokemonList';
const PokemonList = () => {
    // const [pokemonList, setPokemonList] = useState([]);
    // const [isLoading,setIsLoading] =useState(true)
    // const [pokedexUrl , setPokeydexUrl] = useState("https://pokeapi.co/api/v2/pokemon")
    // const [nextUrl, setNextUrl] = useState('')
    // const [prevUrl, setPrevUrl] = useState('')
        

    const [pokemonListState, setPokemonListState] = usePokemonList("https://pokeapi.co/api/v2/pokemon");
  return (
    <>
        <div className='flex flex-col  items-center mt-7 text-2xl  w-full'>
          <div className='p-2 text-3xl font-semibold text-black'>PokemonList</div>
          <div className=' w-full flex flex-wrap justify-center'>   
           {(pokemonListState.isLoading)? 'Loading...':
            pokemonListState.pokemonList.map((p)=><Pokemon name={p.name} image={p.image} key={p.id} id={p.id} className='h-2xl w-2xl bg-red-600 ' />)}
          </div>
          <div className='flex justify-center gap-5 my-5'>
            <button className='bg-amber-600 hover:bg-amber-800 p-2 rounded w-30 cursor-pointer' disabled={pokemonListState.prevUrl== null} onClick={()=> {
              const urlToSet= pokemonListState.prevUrl;
              setPokemonListState({...pokemonListState, pokedexUrl: urlToSet})}}>Previous</button>

            <button className='bg-amber-600 hover:bg-amber-800 p-2 rounded w-30 cursor-pointer' disabled={pokemonListState.nextUrl== null} onClick={()=> {
              const urlToSet= pokemonListState.nextUrl;
              setPokemonListState({...pokemonListState,pokedexUrl: urlToSet})}}>Next</button>
          </div>
          
      
        </div>
    </>
  )
}

export default PokemonList