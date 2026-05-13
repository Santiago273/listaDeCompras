import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getItems } from '../api/sheetdb';
import './StatsPage.css';

const StatsPage = () => {
  const [data, setData] = useState([]);
  const [catalog, setCatalog] = useState([]);
  const [filterProduct, setFilterProduct] = useState('');
  const [fechaDesde, setFechaDesde] = useState('');
  const [fechaHasta, setFechaHasta] = useState('');

  // Reemplaza con tu URL real
  const API_URL = "https://sheetdb.io/api/v1/lv9g3qyvhvo7x"; 

  useEffect(() => {
    // Cargar ítems comprados
    getItems().then(res => {
      setData(Array.isArray(res) ? res.filter(i => i.comprado === "TRUE") : []);
    });

    // Cargar catálogo para el filtro
    fetch(`${API_URL}?sheet=catalogo`)
      .then(res => res.json())
      .then(res => {
        if (Array.isArray(res)) setCatalog(res.map(p => p.nombre));
      })
      .catch(e => console.error("Error al cargar catálogo:", e));
  }, []);

  /**
   * FUNCIÓN INTERCAMBIADORA (Punto <-> Coma)
   * Convierte formatos tipo 16,000.00 a 16000.00 para que JS sume miles.
   */
  const procesarNumeroSheet = (valor) => {
    if (valor === null || valor === undefined || valor === "") return 0;
    if (typeof valor === 'number') return valor;

    let s = valor.toString();

    // 1. Si el formato tiene coma y punto (ej: 16,000.00)
    if (s.includes(',') && s.includes('.')) {
      // Quitamos la coma (miles) y dejamos el punto (decimal)
      s = s.replace(/,/g, '');
    } 
    // 2. Por si el formato viene invertido (ej: 16.000,00)
    else if (s.includes('.') && s.includes(',')) {
      s = s.replace(/\./g, '').replace(',', '.');
    }
    // 3. Si solo tiene coma y sospechamos que son miles (ej: 16,000)
    else if (s.includes(',')) {
      const partes = s.split(',');
      if (partes[1].length === 3) {
        s = s.replace(',', ''); // Tratamos como miles
      } else {
        s = s.replace(',', '.'); // Tratamos como decimal
      }
    }

    const num = parseFloat(s);
    return isNaN(num) ? 0 : num;
  };

  const filteredData = data.filter(item => {
    // Convertir fecha de DD/MM/AAAA a objeto Date para comparar
    const [d, m, a] = item.fecha.split('/');
    const fechaItem = new Date(a, m - 1, d);
    
    const desde = fechaDesde ? new Date(fechaDesde) : null;
    const hasta = fechaHasta ? new Date(fechaHasta) : null;

    const cumpleFecha = (!desde || fechaItem >= desde) && (!hasta || fechaItem <= hasta);
    const cumpleProd = filterProduct ? item.nombre === filterProduct : true;

    return cumpleFecha && cumpleProd;
  });

  // Agrupar datos para la gráfica
  const chartData = filteredData.reduce((acc, curr) => {
    const f = curr.fecha;
    const ex = acc.find(a => a.fecha === f);
    const precioLimpio = procesarNumeroSheet(curr.precio);
    
    if (ex) {
      ex.total += precioLimpio;
    } else {
      acc.push({ fecha: f, total: precioLimpio });
    }
    return acc;
  }, []).sort((a, b) => {
    const fechaA = new Date(a.fecha.split('/').reverse().join('-'));
    const fechaB = new Date(b.fecha.split('/').reverse().join('-'));
    return fechaA - fechaB;
  });

  const totalSuma = filteredData.reduce((acc, curr) => acc + procesarNumeroSheet(curr.precio), 0);

  return (
    <div className="stats-container">
      <div className="stats-card">
        <h2>Estadísticas de Gastos </h2>

        <div className="filters-section">
          <div className="filter-group">
            <label>Desde:</label>
            <input type="date" onChange={(e) => setFechaDesde(e.target.value)} />
          </div>
          <div className="filter-group">
            <label>Hasta:</label>
            <input type="date" onChange={(e) => setFechaHasta(e.target.value)} />
          </div>
          <div className="filter-group">
            <label>Producto:</label>
            <select onChange={(e) => setFilterProduct(e.target.value)}>
              <option value="">Todos los productos</option>
              {catalog.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div className="summary-grid">
          <div className="stat-box">
            <span>Gasto Total</span>
            <p>${totalSuma.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="stat-box">
            <span>Cantidad Compras</span>
            <p>{filteredData.length}</p>
          </div>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="fecha" fontSize={10} tickMargin={10} />
              <YAxis fontSize={10} />
              <Tooltip 
                formatter={(value) => [`$${value.toLocaleString('es-AR')}`, 'Total']}
              />
              <Bar dataKey="total" fill="#818cf8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;