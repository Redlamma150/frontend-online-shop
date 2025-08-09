import React, { useState } from 'react'
import FavoriteButton from './FavoriteButton'
import '../styles/ItemCard.css'
import AddToOrderButton from './AddToOrderButton'

const ItemCard = ({ item }) => {
  // ננסה לאתחל ממה שקיים באובייקט (התאם לשם העמודה אצלך: stock_quantity / stock / quantity)
  const initialRemaining =
    item.stock_quantity ?? item.stock ?? item.quantity ?? null

  const [remaining, setRemaining] = useState(initialRemaining)

  return (
    <div className="item-card">
      <img src={item.image_url} alt={item.title} />
      <div className="item-title">{item.title}</div>
      <div className="item-price">${item.price}</div>

      {/* הצגת יתרה */}
      {remaining !== null && (
        <div className="item-stock">יתרה במלאי: {remaining}</div>
      )}

      <div className="item-actions">
        <FavoriteButton itemId={item.id} />
        <AddToOrderButton
          itemId={item.id}
          onRemainingUpdate={(newQty) => setRemaining(newQty)}
        />
      </div>
    </div>
  )
}

export default ItemCard
