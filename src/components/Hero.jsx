import React, { useState, useEffect } from 'react';
import { fetchMovies, fetchMovieDetail } from '../utils/api';
import './Hero.css';

const Hero = () => {
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        const getHeroMovie = async () => {
            const movies = await fetchMovies('Avengers');
            if (movies.length > 0) {
                const randomIndex = Math.floor(Math.random() * movies.length);
                const detail = await fetchMovieDetail(movies[randomIndex].imdbID);
                setMovie(detail);
            }
        };
        getHeroMovie();
    }, []);

    if (!movie) return <div className="hero-placeholder"></div>;

    return (
        <header className="hero"
            style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(17,17,17,1)), url(${movie.Poster})`,
            }}
        >
            <div className="hero__contents">
                <h1 className="hero__title">{movie.Title}</h1>
                <div className="hero__buttons">
                    <button className="hero__button hero__button--play">▶ Play</button>
                    <button className="hero__button hero__button--list">My List</button>
                </div>
                <p className="hero__description">{movie.Plot}</p>
            </div>
            <div className="hero--fadeBottom"></div>
        </header>
    );
};

export default Hero;
