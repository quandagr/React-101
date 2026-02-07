import React from 'react'

export const ProductCard = ({ imageUrl, title, price }) => {
  return (
    <div className="card" style={{ width: "18rem" }}>
  <img src={imageUrl} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p className="card-text">${price}</p>
    
</div>
</div>
  )
}