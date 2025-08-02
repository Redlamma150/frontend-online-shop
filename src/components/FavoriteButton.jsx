import React, { useContext, useEffect, useState } from 'react'
import { addFavorite, isFavorite, removeFavorite } from '../services/ApiService';
import { useNavigate } from 'react-router-dom';
import UserContext from '../contexts/UserContext';

const FavoriteButton = ({ itemId }) => {
    const [favorite, setFavorite] = useState(false);
const navigate = useNavigate();
     const { currentUser } = useContext(UserContext);

    useEffect(() => {
        if (!currentUser) return;
        const checkFavorite = async () => {
            try {
                const { data } = await isFavorite(itemId);
                setFavorite(data);
            } catch (err) {
                console.error("Failed to check favorite", err);
            }
        };
        checkFavorite();
    }, [itemId, currentUser]);
    
    const toggleFavorite = async () => {
         if (!currentUser) {
            navigate('/login');
            return;
        }
        
        try {
            if (favorite) {
                await removeFavorite(itemId);
                setFavorite(false);
            } else {
                await addFavorite(itemId);
                setFavorite(true);
            }
        } catch (err) {
            console.error("Failed to update favorite", err);
        }
    };

    return (
        <button className='favorite-button' onClick={toggleFavorite}>
            {favorite ? '❤️' : '🤍'}
            
        </button>
    )
}

export default FavoriteButton