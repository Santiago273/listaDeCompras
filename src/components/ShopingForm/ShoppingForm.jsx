import { useState } from 'react';
import './ShoppingForm.css';

const ShoppingForm = ({ onAddToList, catalog, onAddToCatalog }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddToCatalog = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddToCatalog(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className="shopping-form-container">
      <div className="form-group">
        <label>Elegir producto:</label>
        <select onChange={(e) => e.target.value && onAddToList(e.target.value)} defaultValue="">
          <option value="" disabled>Selecciona un producto...</option>
          {catalog.map((prod, index) => (
            <option key={index} value={prod}>{prod}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Nuevo producto al catálogo:</label>
        <div className="input-with-button">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ej: Jabón, Manzanas..."
          />
          <button onClick={handleAddToCatalog}>Agregar</button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingForm;