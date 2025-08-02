import React, { useEffect, useState } from 'react';
import { getLatestClosedOrderItems, getTempOrderItems, getUserOrders } from '../services/ApiService';
import { useNavigate } from 'react-router-dom';
import '../styles/ThankYouPage.css';

const ThankYouPage = () => {
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetch = async () => {
            try {
                const { items } = await getLatestClosedOrderItems();
                setItems(items);
                const total = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
                setTotal(total);
            } catch (err) {
                console.error("Failed to load thank you page data", err);
            }
        };

        fetch();
    }, []);

    return (
        <div className="thank-you-page">
            <h1>🎉 תודה על ההזמנה!</h1>
            <p>ההזמנה שלך התקבלה בהצלחה. סיכום:</p>

            {items.length > 0 ? (
        <>
      <table className="thank-you-items">
        <thead>
          <tr>
            <th>תמונה</th>
            <th>שם פריט</th>
            <th>כמות</th>
            <th>מחיר</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td><img src={item.image_url} alt={item.title} width="40" /></td>
              <td>{item.title}</td>
              <td>{item.quantity}</td>
              <td>${item.unit_price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>סה״כ לתשלום: ${total.toFixed(2)}</h3>
      </>
    ) : (
        <p>אין פריטים בהזמנה.</p>
    )
}
<button onClick={() => navigate('/items')}>חזרה לחנות</button>
    </div >
  );
};

export default ThankYouPage;
