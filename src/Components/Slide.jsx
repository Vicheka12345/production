import React from 'react'
import "./slide.css"
import slideImage from "../assets/Rectangle 44.png"
import { Fragment } from 'react'
const Slide = ({ title, subtitle, discount, image }) => {
    return (
        <div className="slide-wrapper">
            <div className="slide"  data-aos="fade-up">
            <img src={image || slideImage} alt="McDonald's Promo" className="background-image" />
            <div className="badge">{discount}</div>
            <div className="info-content" data-aos="fade-right" data-aos-delay="200">
                <h3>{subtitle}</h3>
                <h1>{title}</h1>
            </div>
            <div className="action-area" data-aos="zoom-in" data-aos-delay="400">
                <div className="plus-btn">
                    <span>+</span>
                </div>
            </div>
        </div>
        </div>
       
    )
}

export default Slide