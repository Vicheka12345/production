import React from 'react'
import "./Title.css"
import slideImage3 from "../assets/img/image3.jpg"
import foodImage1 from "../assets/img/burger.jpg"
import foodImage2 from "../assets/img/checken.jpg"
import foodImage3 from "../assets/img/chicken ft tomato.jpg"
import foodImage4 from "../assets/img/pizza.jpg"
import foodImage5 from "../assets/img/Turkey.jpg"
import burgerImage from "../assets/Rectangle 44.png"

const Title = ({text, image, title, desc, price}) => {
    
    const items = [
        {
            title: "Royal Cheese Burger with extra Fries",
            desc: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium",
            price: "23.10",
            image: foodImage1
        },
        {
            title: "The classics for 3",
            desc: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
            price: "23.10",
             image: foodImage2
        },
        {
            title: "The classics for 3",
            desc: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
            price: "23.10",
             image: foodImage3
        },
         {
            title: "The classics for 3",
            desc: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
            price: "23.10",
            image: foodImage4
        },
         {
            title: "The classics for 3",
            desc: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
            price: "23.10",
             image: foodImage5
        },
         {
            title: "The classics for 3",
            desc: "1 McChicken™, 1 Big Mac™, 1 Royal Cheeseburger, 3 medium sized French Fries , 3 cold drinks",
            price: "23.10",
             image: foodImage1
        }
    ]
    
    return (
        <React.Fragment>
            <div className='title' data-aos="fade-right">
            <h2 className='title-text'>
               {text}
            </h2>  
        </div>
        <div className="image-coca">
            {items.map((item, index) => (
                <div className="menu-card" key={index} data-aos="fade-up">
                    <div className="card-info">
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                        <h4>GBP {item.price}</h4>
                    </div>
                    <div className="card-image">
                       <div className="image-bg">   
                             <img src={item.image || burgerImage} alt="Burger Meal" />
                       </div>
                       <div className="cover-btn">
                            <div className="add-btn">
                                <span>+</span>
                            </div>
                       </div>
                       
                      
                    </div>
                </div>
            ))}
        </div>
        </React.Fragment>
        
    )
}


export default Title