import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.jsx'
import { ProductCard } from './Components/ProductCard.jsx'
import laptopImage from './assets/coding-on-laptop.jpg'
import phoneImage from './assets/phone.avif'
import monitorsImage from './assets/monitors.jpg'
import keyboardImage from './assets/keyboard.avif'

function App() {
  

  return (
    <div className = "container mt-5">
    <h1>Hello World, I am Quanda! </h1>
    <div className="row">
      <div className="col-md-3">
        <ProductCard imageUrl={laptopImage} title="Laptop" price={1200} />
      </div>
      <div className="col-md-3">
        <ProductCard imageUrl={phoneImage} title="Phone" price={1500} />
      </div>
      <div className="col-md-3">
        <ProductCard imageUrl={monitorsImage} title="Monitors" price={1942} />
      </div>
      <div className="col-md-3">
        <ProductCard imageUrl={keyboardImage} title="Keyboard" price={150} />
      </div>
    </div>
     </div>
  )

}

export default App