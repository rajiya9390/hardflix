import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import { CATEGORIES } from './utils/api';
import './index.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />

      <div className="app__rows">
        {CATEGORIES.map((category, index) => (
          <MovieRow
            key={category.title}
            title={category.title}
            query={category.query}
            isLargeRow={index === 0} // First row is large (Originals style)
          />
        ))}
      </div>

      <footer className="footer" style={{ padding: '50px 4%', color: '#808080', fontSize: '0.9rem', textAlign: 'center' }}>
        <p>&copy; 2026 HARDFLIX - Built with React & OMDB</p>
      </footer>
    </div>
  );
}

export default App;
