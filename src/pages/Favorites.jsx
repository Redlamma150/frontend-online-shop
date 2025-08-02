import React, { useEffect, useState } from 'react'
import '../styles/Favorites.css'
import { fetchItemById, getFavorites, removeFavorite } from '../services/ApiService';
import ItemCard from '../components/ItemCard';


const Favorites = () => {
    const [favoriteItems, setFavoriteItems] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const loadFavorites = async () => {
        try {
            const { data: favorites } = await getFavorites ();
            const items = await Promise.all(
                favorites.map(fav => fetchItemById(fav.item_id).then(res => res.data))
            );
            setFavoriteItems(items);
        } catch (err) {
            console.error("Failed to load favorites: ", err);
        }
            setLoading(false);
        }
    const handleRemoveFavorite = async (itemId) => {
        await removeFavorite(itemId);
        setFavoriteItems(prev => prev.filter(item => item.id !== itemId));
    }

    useEffect(() => {
    loadFavorites();
    }, []);

    if(loading) return <p className='loading'>טוען מועדפים ...</p>
            
  return (
    <div className='favorites-container'>
        <h2>Your Favorite items </h2>
        {favoriteItems.length === 0 ? (
            <p>אין מועדפים עדיין.</p>
            ) : (
                <div className='favorites-grid'>
                    {favoriteItems.map(item => (
                        <ItemCard
                            key={item.id}
                            item={item}
                            isFavorite={true}
                            onRemoveFavorite={handleRemoveFavorite}
                        />
                    ))}
                </div>
            )}
        </div>
  )
}

export default Favorites