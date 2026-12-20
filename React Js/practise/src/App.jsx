import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


// class Car {
  
//   constructor(name){
//     this.brand = name;
//   }
// }



function App() {
 
const mycar = {
  brand: "Merc",
  model: 232432
}

  return (
    <>
      <h1>REact Page</h1>
      <h2>My car Brand: {mycar.brand}</h2>
      <h3>My car MOdel no : {mycar.model}</h3>
      
      
    </>
  )
}

export default App
