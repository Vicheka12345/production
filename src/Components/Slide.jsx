import React from 'react'
import "./slide.css"
import slideImage from "../assets/Rectangle 44.png"
import { Fragment } from 'react'
const Slide = ({ title, subtitle, discount, image }) => {
    return (
        <div className="slide-wrapper">
            <div className="slide">
            <img src={image || slideImage} alt="McDonald's Promo" className="background-image" />
            <div className="badge">{discount}</div>
            <div className="info-content">
                <h3>{subtitle}</h3>
                <h1>{title}</h1>
            </div>
            <div className="action-area">
                <div className="plus-btn">
                    <span>+</span>
                </div>
            </div>
        </div>
        </div>
       
    )
}

export default Slide