import React from 'react'
import Slide from './Slide.jsx'
import Title from './Title.jsx'
import Drinks from './Drinks.jsx'
import slideImage1 from "../assets/img/image1.jpg"  
import slideImage2 from "../assets/img/image2.jpg"
import slideImage3 from "../assets/img/image3.jpg"
import "./groupSlide.css"

function GroupSlide() {
    return (
      <>
        <div className="slide-container">
            <Slide 
                subtitle="Welcome to our Restaurant" 
                title="San.Kosamak" 
                discount="-20%"
                image={slideImage1}
            />
            <Slide 
                subtitle="Welcome to our Restaurant" 
                title="Wang.churan" 
                discount="-20%"
                image={slideImage2}
            />
            <Slide 
                subtitle="Welcome to our Restaurant " 
                title="ChhingErr" 
                discount="-100%" 
                image={slideImage3}
            />
            <Slide
            subtitle="Welcome to our Restaurant" 
            title="San.Kosamak" 
            discount="-20%"
            image={slideImage1}
            />
            <Slide
            subtitle="Welcome to our Restaurant" 
            title="San.Kosamak" 
            discount="-20%"
            image={slideImage1}
            />
            <Slide
            subtitle="Welcome to our Restaurant" 
            title="San.Kosamak" 
            discount="-20%"
            image={slideImage1}
            />
            <Slide
            subtitle="Welcome to our Restaurant" 
            title="San.Kosamak" 
            discount="-20%"
            image={slideImage1}
            />  
        </div>
        <Title text="Our Fast Food" />
        <Drinks />
    </>
    
    )
}

export default GroupSlide