import React, { useState, useEffect, useRef } from 'react';
import { fetchMovies } from '../utils/api';
import MovieCard from './MovieCard';
import './MovieRow.css';

const MovieRow = ({ title, query, isLargeRow }) => {
    const [movies, setMovies] = useState([]);
    const rowRef = useRef(null);

    useEffect(() => {
        const getMovies = async () => {
            const data = await fetchMovies(query);
            setMovies(data);
        };
        getMovies();
    }, [query]);

    const handleScroll = (direction) => {
        if (rowRef.current) {
            const { scrollLeft, clientWidth } = rowRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <div className="movieRow">
            <h2 className="movieRow__title">{title}</h2>
            <div className="movieRow__container">
                <button className="movieRow__nav movieRow__nav--left" onClick={() => handleScroll('left')}>&lt;</button>
                <div className="movieRow__posters" ref={rowRef}>
                    {movies.map((movie) => (
                        <MovieCard key={movie.imdbID} movie={movie} isLargeRow={isLargeRow} />
                    ))}
                </div>
                <button className="movieRow__nav movieRow__nav--right" onClick={() => handleScroll('right')}>&gt;</button>
            </div>
        </div>
    );
};

export default MovieRow;
