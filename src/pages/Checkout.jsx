import React, { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import UserContext from '../contexts/UserContext';
import { completeOrder, getOrderItems, getTempOrderItems } from '../services/ApiService';
import '../styles/Checkout.css';


const Checkout = () => {
    const [address, setAddress] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [items, setItems] = useState([]);
    const [total, setTotal] = useState(0);

    const { currentUser } = useContext(UserContext);
    const navigate = useNavigate();

    useEffect(() => {
    fetchTempOrderItems();
  }, []);

   const fetchTempOrderItems = async () => {
    try {
      const { data } = await getOrderItems('temp'); 
      setItems(data);
      const totalAmount = data.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
      setTotal(totalAmount);
    } catch (err) {
      console.error('Failed to fetch order items', err);
    }
  };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!address || !cardNumber || !expiry || !cvv) {
            alert("בבקשה מלא את כל השדות.");
            return;
        }

        try {
            const orderId = await completeOrder(address); // הפונקציה שולחת רק כתובת
            alert("ההזמנה הושלמה בהצלחה!");
            navigate('/thank-you' , { state: { orderId } });
        } catch (err) {
            console.error("Failed to complete order", err);
            alert("בעיית ביצוע ההזמנה.");
        }
    };

    return (
        <div className="checkout-form">
            <h2>Complete Your Order</h2>
             {/* טבלת פריטים */}
      {items.length > 0 && (
        <div className="order-summary">
          <table className="checkout-items-table">
            <thead>
              <tr>
                <th>תמונה:</th>
                <th>פירוט</th>
                <th>כמות</th>
                <th>מחיר ליחידה</th>
                <th>סך הכל</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td><img src={item.image_url} alt={item.title} /></td>
                  <td>{item.title}</td>
                  <td>{item.quantity}</td>
                  <td>${item.unit_price.toFixed(2)}</td>
                  <td>${(item.quantity * item.unit_price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>סך הכלֿ: ${total.toFixed(2)}</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label>כתובת:
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
        </label>
        <label>מספר כרטיס אשראי:
          <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="1234 5678 9012 3456" />
        </label>
        <label>תוקף כרטיס:
          <input type="text" value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM/YY" />
        </label>
        <label>CVV:
          <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value)} placeholder="123" />
        </label>
        <button type="submit">השלם הזמנה</button>
      </form>
    </div>
    )
}

export default Checkout