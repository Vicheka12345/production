import React from "react";
import "./Burger.css";
import Group from "../assets/Group 23.jpg";
import burgerImage from "../assets/Rectangle 44.png";
function burger() {
  return (
    <div>
      <div className="burger-block">
        <div className="burger-blur">
          <img src={Group} alt="" />
        </div>
        <div className="burger-image">
          <img src={burgerImage} alt="Burger" />
        </div>
        <div className="sponsor">
          <p>◔ Open Until 3:00AM</p>
        </div>
        <div className="burger-box">
          <h2>3.4</h2>
           
          <p>
            <i style={{color:'gold'}} className="fa-solid fa-star"></i>
            <i style={{color:'gold'}} className="fa-solid fa-star"></i>
            <i style={{color:'gold'}} className="fa-solid fa-star"></i>
            <i style={{color:'gold'}} className="fa-solid fa-star"></i>
            1,360 reviews

          </p>
         
        </div>
        <div className="text">
          <h1>Wellcome to Our Restaurants</h1>
        </div>
        <div className="box-text">
          <div className="border-text">
            <p>
              <i style={{padding:'9px'}} class="fa-solid fa-book"></i>
              Minimum order:12 GBP
              </p>
          </div>
          <div className="border-text">
            <p>
              <i style={{padding:'9px'}} class="fa-solid fa-bicycle"></i>
              Delivery in 30-40 min
              </p>
          </div>
        </div>

      </div>
      <div className="donal">
        <div className="donal-text">
          All from  Affer   Our Restaurant
        </div>
        <div className="donal-box">
          <input className="donal-input" type="text" placeholder="Search" />
        </div>
      </div>
      <div className="menu">
        <ul>
          <li><a href="">Offer</a></li>
          <li><a href="">Burgers</a></li>
          <li><a href="">Fries</a></li>
          <li><a href="">Snacks</a></li>
          <li><a href="">Salads</a></li>
          <li><a href="">Cold drink</a></li>
          <li><a href="">Happy meal</a></li>
          <li><a href="">Desserts</a></li>
          <li><a href="">Hot drinks</a></li>
          <li><a href="">Sauces</a></li>
          <li><a href="">Orbit</a></li>
        </ul>
      </div>
    </div>
  );
}
export default burger;
