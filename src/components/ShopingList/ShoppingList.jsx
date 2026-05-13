import ShoppingItem from '../ShopingItem/ShoppingItem';
import './ShoppingList.css';

const ShoppingList = ({ title, items, onCheck, type }) => {
  return (
    <div className={`shopping-list-container ${type}`}>
      <h3 className="list-title">{title}</h3>
      <div className="list-items">
        {items.length === 0 ? (
          <p className="empty-msg">No hay productos aquí.</p>
        ) : (
          items.map((item) => (
            <ShoppingItem key={item.id} item={item} onCheck={onCheck} />
          ))
        )}
      </div>
    </div>
  );
};

export default ShoppingList;