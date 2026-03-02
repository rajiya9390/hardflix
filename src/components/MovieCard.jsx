import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, isLargeRow }) => {
    const isPlaceholder = movie.Poster === 'N/A';

    return (
        <div className={`movieCard ${isLargeRow ? 'movieCard--large' : ''}`}>
            {!isPlaceholder ? (
                <img
                    className="movieCard__poster"
                    src={movie.Poster}
                    alt={movie.Title}
                />
            ) : (
                <div className="movieCard__placeholder">
                    <span>{movie.Title}</span>
                </div>
            )}
            <div className="movieCard__info">
                <h4 className="movieCard__title">{movie.Title}</h4>
                <span className="movieCard__year">{movie.Year}</span>
            </div>
        </div>
    );
};

export default MovieCard;
