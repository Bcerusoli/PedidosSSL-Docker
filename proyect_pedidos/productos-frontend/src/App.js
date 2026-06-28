import React, { useState, useEffect, useCallback } from 'react';
import ProductoList from './components/ProductoList';
import { getPedidos } from './api/pedidosApi';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarProductos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getPedidos();
      const data = Array.isArray(res.data) ? res.data : [];

      const totales = {};
      data.forEach((p) => {
        const producto = p.producto || 'Sin nombre';
        const cantidad = Number(p.cantidad) || 0;
        totales[producto] = (totales[producto] || 0) + cantidad;
      });

      const ordenados = Object.entries(totales).sort((a, b) => b[1] - a[1]);
      setProductos(ordenados);
    } catch (err) {
      console.error('Error al cargar productos:', err);
      setProductos([]);
      setError('Error al cargar los productos. Verifique que el backend esté activo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarProductos();
  }, [cargarProductos]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Productos pedidos - Cafetería</h1>
      </header>

      <main className="app-main">
        <div className="toolbar">
          <button className="btn btn-secondary" onClick={cargarProductos}>
            Actualizar
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <ProductoList productos={productos} loading={loading} />
      </main>
    </div>
  );
}

export default App;
