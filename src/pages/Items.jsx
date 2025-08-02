import React, { useEffect, useState } from 'react'
import '../styles/Items.css'
import { fetchItems } from '../services/ApiService';
import ItemCard from '../components/ItemCard';

const Items = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const loadItems = async () => {
            try {
                const { data } = await fetchItems();
                setItems(data);
            } catch (err) {
                console.error("Failed to fetch items", err);
            }
        };

        loadItems();
    }, []);

    return (
        <div className='items-page'>
            <h2>פריטים זמינים</h2>
            <div className='items-container'>
                {items.map((item) => (
                    <ItemCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    )
}

export default Items