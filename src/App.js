import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import MovieDetail from './components/MovieDetail';
import MovieForm from './components/MovieForm';
import AddStar from './components/AddStar';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetail />} />
      <Route path="/movie/add" element={<MovieForm />} />
      <Route path="/movie/edit/:id" element={<MovieForm />} />
      <Route path="/movie/:id/add-stars" element={<AddStar />} />
    </Routes>
  );
}

export default App;