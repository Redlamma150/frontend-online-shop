// src/components/OrderPopup.jsx
import React, { useEffect, useState } from 'react';
import {
    getUserOrders,
    getOrderItems,
    addItemToOrder,
    removeItemFromOrder
} from '../services/ApiService';
import '../styles/OrderPopup.css';
import { useNavigate } from 'react-router-dom';

const OrderPopup = ({ onClose, onGoToOrder }) => {
    const [items, setItems] = useState([]);


    const fetchTempOrderItems = async () => {
        try {
            const { data: orders } = await getUserOrders();
            const tempOrder = orders.find(order => order.status === "TEMP");
            if (tempOrder) {
                const { data: orderItems } = await getOrderItems(tempOrder.id);
                setItems(orderItems);
            } else {
                setItems([]);
            }
        } catch (err) {
            console.error("Failed to load order items", err);
        }
    };
    useEffect(() => {
        fetchTempOrderItems();
    }, []);

    const handleAdd = async (itemId) => {
        try {
            await addItemToOrder(itemId);
            setItems(prev =>
                prev.map(item =>
                    item.item_id === itemId ? { ...item, quantity: item.quantity + 1 } : item
                )
            );
        } catch (err) {
            console.error("Failed to add item", err);
        }
    };

    const handleRemove = async (itemId) => {
        try {
            await removeItemFromOrder(itemId);
            setItems(prev =>
                prev
                    .map(item =>
                        item.item_id === itemId
                            ? { ...item, quantity: item.quantity - 1 }
                            : item
                    )
                    .filter(item => item.quantity > 0) // מסיר מהתצוגה אם הכמות אפס
            );
        } catch (err) {
            console.error("Failed to remove item", err);
        }
    };

    return (
        <div className="order-popup">
            <div className="popup-content">
                <h3>🛒 הפריטים בהזמנה שלך:</h3>

                {items.length === 0 ? (
                    <p>ההזמנה שלך ריקה.</p>
                ) : (
                    <ul className="popup-items-list">
                        {items.map(item => (
                            <li key={item.item_id} className="popup-item">
                                <img src={item.image_url} alt={item.title} />
                                <div className="popup-details">
                                    <p className="popup-title">{item.title}</p>
                                    <p className="popup-price">₪{(item.unit_price * item.quantity).toFixed(2)}</p>
                                    <div className="popup-quantity">
                                        <button className="popup-btn" onClick={() => handleRemove(item.item_id)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button className="popup-btn" onClick={() => handleAdd(item.item_id)}>+</button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="popup-actions">
                    <button className="popup-action-btn" onClick={onGoToOrder}>עבור להזמנה</button>
                    <button className="popup-action-btn" onClick={onClose}>המשך לקנות</button>
                </div>
            </div>
        </div>
    );
};

export default OrderPopup;

