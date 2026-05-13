import { useState } from 'react';
import './PriceModal.css';

const PriceModal = ({ isOpen, itemName, onConfirm, onCancel }) => {
  const [price, setPrice] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (price > 0) {
      onConfirm(price);
      setPrice('');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>💰 ¿Cuánto costó?</h3>
        <p>Introduce el precio para <strong>{itemName}</strong></p>
        <form onSubmit={handleSubmit}>
          <input 
            type="number" 
            step="0.01" 
            autoFocus
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
          />
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>Cancelar</button>
            <button type="submit" className="btn-confirm">Confirmar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PriceModal;