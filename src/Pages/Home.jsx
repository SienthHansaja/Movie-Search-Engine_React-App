import '../css/Home.css';
import React, { useEffect, useRef, useState } from 'react'
import MovieCard from '../components/MovieCard'
import { getPopularMovies, searchrMovies } from '../services/api';

const Home = () => {

    const [searchQuery, setSearchQuery] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [movies, setMovies] = useState([]);

    useEffect(()=>{
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                setError("Failed to load movies..")
            }
            finally{
                setLoading(false);
            }
            
        }

        loadPopularMovies();
    },[])


    // const movies = [
    //     {id:1, title: "Inception", url: "../assets/inception.jpg", release_date: "2010-07-16"},
    //     {id: 2, title: "The Dark Knight", url: "https://example.com/dark-knight", release_date: "2008-07-18"},
    //     {id: 3, title: "Interstellar", url: "https://example.com/interstellar", release_date: "2014-11-07"},
    //     {id: 4, title: "The Matrix", url: "https://example.com/matrix", release_date: "1999-03-31"},
    //     {id: 12, title: "Harry Potter and the Sorcerer's Stone", url: "https://example.com/harry-potter-1", release_date: "2001-11-16"},
    //     {id: 6, title: "Pulp Fiction", url: "https://example.com/pulp-fiction", release_date: "1994-10-14"},
    //     {id: 7, title: "The Lord of the Rings: The Fellowship of the Ring", url: "https://example.com/lotr-fellowship", release_date: "2001-12-19"},
    //     {id: 8, title: "The Lord of the Rings: The Return of the King", url: "https://example.com/lotr-return", release_date: "2003-12-17"},
    //     {id: 9, title: "Avatar", url: "https://example.com/avatar", release_date: "2009-12-18"},
    //     {id: 10, title: "Titanic", url: "https://example.com/titanic", release_date: "1997-12-19"},
    //     {id: 11, title: "The Avengers", url: "https://example.com/avengers", release_date: "2012-05-04"}
    // ]

    const handleSearch = async (e)=>{
         e.preventDefault();
        if(!searchQuery.trim()) {
            setError("Please enter a search query");
            return;
        }
        if(loading) return;

        setLoading(true);

        try {
            const searchResults = await searchrMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        } catch (error) {
            setError("Failed to search movies..");
            console.error("Search error:", error);
        } finally{
            setLoading(false);
        }


        
    }
   
  return (
    <div className='home'>
        <form onSubmit={handleSearch} className='search-from'>
            <input type="text" className="search-input" placeholder='Search for movies...' 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            />
             
            <button className="search-button">Search</button>
        </form>

        <div className="error">
         {error && <div className="error-msg">{error}</div>}
        </div>
       
        {loading ?( <div className="loading">Loading...</div>
         ) :( 
        <div className="movie-grid">
            {movies.map(movie => (
                movie.title.toLowerCase().startsWith(searchQuery.toLowerCase()) &&
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
        )}

        
      
    </div>
  )
}

export default Home
