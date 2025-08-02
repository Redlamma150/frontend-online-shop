import React, { createContext, useContext, useState } from 'react';
import OrderPopup from '../components/OrderPopup';


const OrderPopupContext = createContext();

export const useOrderPopup = () => useContext(OrderPopupContext);

export const OrderPopupProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  return (
    <OrderPopupContext.Provider value={{ isOpen, openPopup, closePopup }}>
      {children}
      {isOpen && <OrderPopup onClose={closePopup} onGoToOrder={() => window.location.href = '/orders'} />}
    </OrderPopupContext.Provider>
  );
};

export default OrderPopupContext;