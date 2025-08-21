import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png';

const Navbar = () => {
  return (
    <nav className='navbar'>
        <div className="navbar-brand">
            <Link to ='/'><img src={logo} alt="" className='logo'/></Link>
        </div>
        <div className="navbar-links">
            <Link to ='/' className='nav-link'>Home</Link>
            <Link to ='/favourites' className='nav-link'>Favourites</Link>
        </div>
    </nav>
  )
}

export default Navbar
