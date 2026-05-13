import { useState, useEffect } from 'react';
import './ShoppingPage.css';

// Componentes
import ShoppingForm from '../components/ShopingForm/ShoppingForm';
import ShoppingList from '../components/ShopingList/ShoppingList';
import PriceModal from '../components/PriceModal/PriceModal';

// API
import { getItems, addItem, updateItem } from '../api/sheetdb';

function ShoppingPage() {
  const [items, setItems] = useState([]);
  const [modalData, setModalData] = useState({ isOpen: false, item: null });
  const [catalog, setCatalog] = useState([]);

  // URL de tu API (Asegúrate de que sea la tuya)
  const API_URL = "https://sheetdb.io/api/v1/lv9g3qyvhvo7x"; 

  // 1. CARGAR CATÁLOGO DESDE EL SHEET (Pestaña 'catalogo')
  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const res = await fetch(`${API_URL}?sheet=catalogo`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setCatalog(data.map(p => p.nombre));
        }
      } catch (e) {
        console.error("Error cargando catálogo del sheet:", e);
      }
    };
    fetchCatalog();
    fetchData(); // Cargar lista de compras
  }, []);

  const fetchData = async () => {
    try {
      const data = await getItems();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error al obtener ítems:", err);
    }
  };

  // 2. GUARDAR EN EL CATÁLOGO (Estado + Google Sheets)
  const handleAddToCatalog = async (nuevoNombre) => {
    if (nuevoNombre && !catalog.includes(nuevoNombre)) {
      setCatalog(prev => [...prev, nuevoNombre]);

      try {
        await fetch(`${API_URL}?sheet=catalogo`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre: nuevoNombre })
        });
      } catch (error) {
        console.error("Error al guardar en la pestaña catalogo:", error);
      }
    }
  };

  const handleAddToList = async (nombreProducto) => {
    const nuevoItem = {
      id: Date.now().toString(),
      nombre: nombreProducto,
      comprado: "FALSE",
      precio: 0,
      fecha: ""
    };
    try {
      await addItem(nuevoItem);
      setItems(prev => [...prev, nuevoItem]);
    } catch (error) {
      console.error(error);
    }
  };

  const handleOpenModal = (id, item) => {
    setModalData({ isOpen: true, item: { id, ...item } });
  };

  const handleConfirmPrice = async (precio) => {
    const { id } = modalData.item;
    const updateData = {
      comprado: "TRUE",
      precio: parseFloat(precio),
      fecha: new Date().toLocaleDateString()
    };
    try {
      await updateItem(id, updateData);
      setItems(prev => prev.map(it => it.id === id ? { ...it, ...updateData } : it));
      setModalData({ isOpen: false, item: null });
    } catch (error) {
      console.error(error);
    }
  };

  // Lógica de limpieza para el total
  const procesarPrecio = (v) => {
    if (!v) return 0;
    let s = v.toString().replace(/\./g, '').replace(',', '.');
    return parseFloat(s) || 0;
  };

  const pendientes = items.filter(i => i.comprado === "FALSE" || !i.comprado);
  const comprados = items.filter(i => i.comprado === "TRUE");
  const total = comprados.reduce((acc, curr) => acc + procesarPrecio(curr.precio), 0);

  return (
    <div className="main-layout">
      <div className="shopping-card">
        <header>
          <h1>Lista de compras</h1>
          <p className="subtitle">Gestión inteligente de compras</p>
        </header>

        <ShoppingForm 
          catalog={catalog} 
          onAddToList={handleAddToList} 
          onAddToCatalog={handleAddToCatalog} 
        />

        <ShoppingList title="Pendientes" items={pendientes} onCheck={handleOpenModal} type="pending" />
        
        <ShoppingList 
          title={`Comprado` } 
          items={comprados} 
          type="purchased"
        />

        <PriceModal 
          isOpen={modalData.isOpen}
          itemName={modalData.item?.nombre}
          onConfirm={handleConfirmPrice}
          onCancel={() => setModalData({ isOpen: false, item: null })}
        />
      </div>
    </div>
  );
}

export default ShoppingPage;