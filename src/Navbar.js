import React from "react";
import {NavLink} from 'react-router-dom'

function Navbar(){
    return <div className="bakery">
        <h1>Bakery</h1>
        <nav>
            <NavLink to={'/'}>Home</NavLink>
            <NavLink to={'/about'}>About</NavLink>
            <NavLink to={'/contact'}>Contact</NavLink>
            <NavLink to={'/category'}>Category</NavLink>
            <NavLink to={'/cart'}>Cart</NavLink>
            
        </nav>
    </div>
}
export default Navbar;