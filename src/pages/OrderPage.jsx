import React, { useEffect, useState } from 'react'
import '../styles/OrderPage.css'
import { getOrderItems } from '../services/ApiService';
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { removeItemFromOrder, cancelTempOrder, completeOrder } from '../services/ApiService';


const OrderPage = () => {
    const { orderId } = useParams();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrderItems();
    }, [orderId]);

    const fetchOrderItems = async () => {
        try {
            const { data } = await getOrderItems(orderId);
            setItems(data);
        } catch (err) {
            console.error("Failed to fetch order items", err);
        } finally {
            setLoading(false);
        }
    };

    const handleCompleteOrder = () => {
        if (items.length === 0) {
            alert("ההזמנה ריקה.");
            return;
        }
        navigate('/checkout', { state: { orderId } });
    };

    const handleRemoveItem = async (itemId) => {
        try {
            await removeItemFromOrder(itemId);
            fetchOrderItems();
        } catch (err) {
            console.error("Failed to remove item from order", err);
        }
    };



    const handleDeleteOrder = async () => {
        const confirmed = window.confirm("אתה בטוח שברצונך למחוק את ההזמנה?");
        if (!confirmed) return;

        try {
            await cancelTempOrder(); // מחיקת TEMP בלבד 
            setItems([]);
            navigate('/orders'); // חזרה לעמוד ההזמנות  
        } catch (err) {
            console.error("Failed to delete order", err);
        }
    };

    const totalOrderSum = items.reduce(
        (sum, item) => sum + item.unit_price * item.quantity, 0
    );

    if (loading) return <div className='order-page'> ממתין לטעינה...</div>

    return (
        <div className='order-page'>
            <h2>הזמנה #{orderId}</h2>

            <div className='order-items'>
                {items.length === 0 ? (
                    <p>לא נמצאו פריטים בהזמנה</p>
                ) : (
                    items.map((item) =>
                        <div className='order-item-card' key={item.id}>
                            <img src={item.image_url || 'https://via.placeholder.com/80'} alt={item.title} />
                            <div className='item-info'>
                                <h4>{item.title}</h4>
                                <p>כמות: {item.quantity}</p>
                                <p>מחיר ליחידה: {item.unit_price.toFixed(2)}</p>
                                {typeof item.remaining_stock !== 'undefined' && (
                                    <p className={item.remaining_stock > 0 ? 'stock-green' : 'stock-red'}>
                                        נשאר במלאי: {item.remaining_stock}
                                    </p>
                                )}


                            </div>
                            <div className='item-summary'>
                                <button className='remove-btn' onClick={() => handleRemoveItem(item.item_id)}>הסר</button>
                            </div>
                        </div>
                    ))
                }
            </div>
            {items.length > 0 && (
                <>
                    <div className='order-total'>
                        <strong>סכום הזמנה:</strong> ${totalOrderSum.toFixed(2)}
                    </div>
                    <button className='delete-order-btn' onClick={handleDeleteOrder}>
                        מחק הזמנה
                    </button>

                    <button className='complete-order-btn' onClick={handleCompleteOrder}>
                        השלם את ההזמנה
                    </button>
                </>
            )}
            <Link to='/orders' className='back-link'>בחזרה להזמנות</Link>
        </div>
    )

}
export default OrderPage