import './App.css'
import Bottles from './Components/Bottles/Bottles'
import { Suspense } from 'react'


const promiseBottle = fetch('../../../public/bottle.json').then(res => res.json())


export default function App(){
  return(
    <>
      <h1>All Bottle</h1>
      <Suspense fallback={<h1>Loading...</h1>}>
        <Bottles promiseBottle={promiseBottle}></Bottles>
      </Suspense>
    </>
  )
}

