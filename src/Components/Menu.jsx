import React from 'react'
import "./Menu.css";
import loGo from "../assets/LOGO 1.png";
function Menu({ onSignupClick }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
        <div className="menu_container">
          <div className="menu-logo">
            <img src={loGo} alt="Logo" />
          </div>
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
          </div>
            <div className={`menu-contacts ${menuOpen ? "open" : ""}`}>
                <ul>
                    <li>
                        <a href="#">Home</a>
                    </li>
                    <li>
                        <a href="#">Special Offers</a>
                    </li>
                    <li >
                        <a href="#">Restaurants</a>
                    </li>
                    <li>
                        <a href="#">Track Order</a>
                    </li>
                </ul>
            </div>
            <div className="menu-signup">
                <button className="btn-signup" onClick={onSignupClick}>Sign Up</button>
            </div>
        </div>
  )
}

export default Menu