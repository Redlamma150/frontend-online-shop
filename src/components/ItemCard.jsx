import React from 'react'
import FavoriteButton from './FavoriteButton'
import '../styles/ItemCard.css'
import AddToOrderButton from './AddToOrderButton'

const ItemCard = ({ item }) => {
  return (
    <div className="item-card">
      <img src={item.image_url} alt={item.title} />
      <div className="item-title">{item.title}</div>
      <div className="item-price">${item.price}</div>
      <div className="item-actions">
        <FavoriteButton itemId={item.id} />
        <AddToOrderButton itemId={item.id} />
      </div>
    </div>
  )
}

export default ItemCard