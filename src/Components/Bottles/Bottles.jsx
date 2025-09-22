import { use } from 'react'
import './Bottles.css'
import Bottle from '../Bottle/Bottle.jsx'


export default function Bottles({promiseBottle}){

    const bottleArr = use(promiseBottle)
    console.log(bottleArr)
    return(
        <div className="bottle-container">
            {
                bottleArr?.products.map(bottle =>
                    <Bottle key={bottle.id} bottle={bottle}></Bottle>
                )
            }
            
        </div>
    )
}