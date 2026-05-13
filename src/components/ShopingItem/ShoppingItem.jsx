import './ShoppingItem.css';

const ShoppingItem = ({ item, onCheck }) => {
  
  const handleButtonClick = () => {
    if (item.comprado === "FALSE" || !item.comprado) {
      onCheck(item.id, item); 
    }
  };

  const displayPrice = (val) => {
    if (!val) return '0';
    const clean = typeof val === 'string' ? val.replace(/,/g, '') : val;
    const num = parseFloat(clean);
    return num.toLocaleString('es-AR');
  };

  return (
    <div className={`shopping-item ${item.comprado === "TRUE" ? 'completed' : ''}`}>
      <div className="item-info">
        <span className="item-name">{item.nombre}</span>
        {item.comprado === "TRUE" && (
          <small className="item-date">{item.fecha}</small>
        )}
      </div>
      
      <div className="item-actions">
        {item.comprado === "TRUE" ? (
          <span className="price-tag">${displayPrice(item.precio)}</span>
        ) : (
          <button className="check-btn" onClick={handleButtonClick}>
            COMPRAR
          </button>
        )}
      </div>
    </div>
  );
};

export default ShoppingItem;