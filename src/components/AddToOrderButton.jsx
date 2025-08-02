import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { addItemToOrder } from '../services/ApiService';
import  OrderPopupContext  from '../contexts/OrderPopupContext';
import UserContext from '../contexts/UserContext';



const AddToOrderButton = ({ itemId }) => {
  const navigate = useNavigate();
  const { openPopup } = useContext(OrderPopupContext);
  const { currentUser } = useContext(UserContext);

  const handleAddToOrder = async () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    try {
      await addItemToOrder(itemId);
      openPopup();
    } catch (err) {
      console.error("Failed to add item to order", err);
    }
  };

  return (
    <button className="order-button" onClick={handleAddToOrder}>
      🛒 הוסף להזמנה
    </button>
  );
};

export default AddToOrderButton;
