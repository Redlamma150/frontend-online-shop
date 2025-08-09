import React, { useEffect, useState } from 'react';
import '../styles/Orders.css';
import { getUserOrders, getOrderItems, cancelTempOrder } from '../services/ApiService';
import { useNavigate } from 'react-router-dom';
import { deleteClosedOrder } from '../services/ApiService';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [expandedOrderId, setExpandedOrderId] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchOrdersWithItems();
    }, []);

    const calculateTotal = (items) =>
        items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);

    const fetchOrdersWithItems = async () => {
        try {
            const { data: ordersData } = await getUserOrders();

            const ordersWithItems = await Promise.all(
                ordersData.map(async (order) => {
                    const { data: items } = await getOrderItems(order.id);
                    const total = calculateTotal(items);
                    return { ...order, items, total };
                })
            );

            setOrders(ordersWithItems);
        } catch (err) {
            console.error('Failed to fetch orders', err);
        }
    };

    const toggleOrderItems = (orderId) => {
        setExpandedOrderId((prev) => (prev === orderId ? null : orderId));
    };

    const handleDeleteOrder = async (order) => {
        const confirmed = window.confirm('בטוח למחוק את ההזמנה?');
        if (!confirmed) return;

        try {
            if (order.status === 'TEMP') {
                await cancelTempOrder();
            } else {
                await deleteClosedOrder(order.id);
            }
            fetchOrdersWithItems();
        } catch (err) {
            console.error('Failed to delete order', err);
        }
    };


    const formatDate = (dateStr) =>
        new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className='orders-page'>
            <h2>ההזמנות שלך</h2>
            {orders.length === 0 ? (
                <p>לא נמצאו הזמנות.</p>
            ) : (
                orders.map((order) => (
                    <div key={order.id} className='order-card'>
                        <p><strong>תאריך:</strong> {formatDate(order.date)}</p>
                        <p>
                            <strong>סטטוס הזמנה:</strong>{' '}
                            <span className={`status-badge ${order.status === 'TEMP' ? 'temp' : 'closed'}`}>
                                {order.status}
                            </span>
                        </p>
                        <p>
                            <strong>סך ההזמנה:</strong>{' '}
                            {order.total !== undefined ? `$${order.total.toFixed(2)}` : '$0.00'}
                        </p>

                        <div className="order-actions">
                            {order.status === 'TEMP' && (
                                <button
                                    className="complete-btn"
                                    onClick={() => navigate('/checkout', { state: { orderId: order.id } })}
                                >
                                    השלם את ההזמנה
                                </button>
                            )}

                            <button className="delete-btn" onClick={() => handleDeleteOrder(order)}>
                                מחק הזמנה
                            </button>


                            <button className="toggle-btn" onClick={() => toggleOrderItems(order.id)}>
                                {expandedOrderId === order.id ? 'הסתר פריטים' : 'הצג פריטים'}
                            </button>
                        </div>

                        {expandedOrderId === order.id && (
                            <table className="order-items-table">
                                <thead>
                                    <tr>
                                        <th>תמונה</th>
                                        <th>פירוט</th>
                                        <th>כמות</th>
                                        <th>מחיר ליחידה</th>
                                        <th>מחיר כולל</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.items.map((item) => (
                                        <tr key={item.id}>
                                            <td><img src={item.image_url} alt={item.title} width="50" /></td>
                                            <td>{item.title}</td>
                                            <td>{item.quantity}</td>
                                            <td>${item.unit_price.toFixed(2)}</td>
                                            <td>${(item.unit_price * item.quantity).toFixed(2)}</td>
                                            <td>נשאר במלאי: {item.remaining_stock}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default Orders;
