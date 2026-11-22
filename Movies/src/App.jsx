import { useEffect, useState } from "react";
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
}