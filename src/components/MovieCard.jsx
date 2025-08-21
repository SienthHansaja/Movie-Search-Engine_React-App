import '../css/MovieCard.css';
import heart from '../assets/heart.png';
const MovieCard = ({movie}) => {

    const onFavouriteClick = ()=>{

    }

  return (
    
    <div className='movie-card'>
       
        <div className="movie-poster">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <div className="movie-overlay">
                <button className="favourite-btn" onClick={onFavouriteClick}><img src={heart} alt="" className='heartImage'/></button>
            </div>
        </div>
   
        <div className="movie-info">
            <h4>{movie.title}</h4>
            <p>{movie.release_date?.split('-')[0]}</p>
        </div>
        
      
    </div>
  )
}

export default MovieCard
