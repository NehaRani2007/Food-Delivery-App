import React, { useContext, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/admin_assets/logo.png'
import search_icon from '../../assets/frontend_assets/search_icon.png'
import basket_icon from '../../assets/frontend_assets/basket_icon.png'
import { Link} from 'react-router-dom';

import { StoreContext } from '../Context/StoreContext'
const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home");
const{getTotalCartAmount} =useContext(StoreContext);
  return (
    <div className="navbar">
  <img src={logo}className='logo' /> 
     <ul className="navbar-menu">
      <Link to='/' className={menu === "home" ? "active" : ""} onClick={() => setMenu("home")}>home</Link>
      <a href='#explore-menu' className={menu === "menu" ? "active" : ""} onClick={() => setMenu("menu")}>menu </a>
      <a href="#app-download" className={menu === "mobile-app" ? "active" : ""} onClick={() => setMenu("mobile-app")}>mobile-app</a>
      <a  href="#footer" className={menu === "contact us" ? "active" : ""} onClick={() => setMenu("contact us")}>contact us</a>
     </ul>
     <div className="navbar-right">
      <img src={search_icon} />
    
   <div className="navbar-search-icon">
     <Link to='/cart'> <img src=  {basket_icon} /></Link>
      <div className={getTotalCartAmount()===0?"":"dot"}></div>
     </div>
     <button onClick={() => setShowLogin(true)}>sign in</button>
      </div>
    </div>
  )
}

export default Navbar