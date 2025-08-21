import React from 'react'
import MovieCard from './components/MovieCard';
import Home from './Pages/Home';
import { Route, Routes } from 'react-router-dom';
import Favourites from './Pages/Favourites';
import Navbar from './components/Navbar';
import './css/App.css';

const App = () => {
  return (
    <>
    <Navbar/>
   <main className='main-content'>
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/favourites' element={<Favourites />}></Route>
    </Routes>

   </main>
   </>
  )
}

export default App
