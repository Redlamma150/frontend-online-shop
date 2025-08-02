import React from 'react';
import '../styles/Modal.css';

const ConfirmModal = ({ title, message, onCancel, onConfirm }) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="modal-buttons">
          <button className="cancel-btn" onClick={onCancel}>בטל</button>
          <button className="confirm-btn" onClick={onConfirm}>אשר</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
