const API_KEY = "bd44d15e0247f7aeacb122d5ae6de98d";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async ()=>{
    const respone = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    const data = await respone.json();
    return data.results;
};


export const searchrMovies = async (query)=>{
    const respone = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await respone.json();
    return data.results;
};

