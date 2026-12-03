import { useEffect, useState } from "react";
import "./App.css";
const API_KEY=import.meta.env.api_key;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
function App(){
const [movies,setMovies]=useState([]);
const [search,setSearch]=useState("");
const [selectedMovie,setselectedMovie]=useState(null);
const [loading,setLoading]=useState(false);
const [error,setError]=useState("");
async function fetchmovies(querry="") {
setLoading(true);
setError("");
const endpoint=querry.trim()? "/search/movie":"/movie/popular";
const params=new URLSearchParams({api_key:API_KEY,language:"en-US",page:"1"});
if (querry.trim()){
  params.set("query",querry.trim());
}
try{
  const response=await fetch(`${BASE_URL}${endpoint}?${params}`);
  if (!response.ok){
    throw new Error("Unable to fetch movies.Check your API key");
  }
  const data=await response.json();
  setMovies(data.results || []);
}catch(err){
  setError(err.message);
  setMovies([]);
}finally{
  setLoading(false);
}
}
useEffect (() => {
  fetchmovies();
},[]);
function handleSearch(event){
  event.preventDefault();
  setselectedMovie(null);
  fetchmovies(search);
}
function handlePopular(){
  setSearch("");
  setselectedMovie(null);
  fetchmovies();
}
return (
  <div className="app">
    <header className="header">
      <h1>Movie Explorer</h1>
      <p>Discover Amazing Movies from Aound the World</p>
      <form className="search-form" onSubmit={handleSearch}>
        <input type="text" placeholder="Search for a Movie..." value={search} onChange={(event)=>setSearch(event.target.value)} />
        <button type="submit">Search</button>

      </form>
      <button className="popular-button" onClick={handlePopular}>Popular Movies</button>
    </header>
    <main>
      <h2>Explore Movies</h2>
      {loading &&<p>Loading Movies...</p>}
      {error &&<p className="error">{error}</p>}
      {!loading && !error &&movies.length==0 &&(<p>No Movies Found</p>)}
      {!loading && !error &&(
        <div className="container">
          {movies.map((movie)=>(
            <div className="movie-card" key={movie.id}>
              {movie.poster_path?(
                <img src={`${IMAGE_URL}${movie.poster_path}`} alt={movie.title} />
              ):(<div className="no-poster">No Poster Available</div>)}
            </div>
          ))}
        </div>
      )}
    </main>
  </div>
)
}