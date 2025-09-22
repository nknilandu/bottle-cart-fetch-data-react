import { useState } from 'react';
import './Bottle.css'


export default function  Bottle({bottle}){

    const [cart, setCart] = useState(false);

    const handleToggle =()=> {
        setCart(!cart)
    }


    const { name, image_url,  capacity_ml, price_usd} = bottle;
    return(
        <div className="bottle-card">
            <img src={image_url}></img>
            <p>{name}</p>
            <p>Price: ${price_usd}</p>
            <small>Stock: {capacity_ml}</small>
            <button onClick={handleToggle} className={cart && 'added'}>
                { cart ? "Added" : "Add to cart"}
            </button>
        </div>
    )
}

 