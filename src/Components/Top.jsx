import React from 'react'
import myPic from "../assets/item.jpg";
import "./Top.css";
function Top() {
  return (
     <div className="container">
          <div className="container_right">
            <h2>Get 5% off Your First order: Promotion: ORDER</h2>
            <h2>Regent Street A4 London</h2>
          </div>
          <div className="container_left ">
            <img src={myPic} alt="item" />
          </div>
          
        </div>
  )
}

export default Top