import React, { useState, useEffect, useCallback } from 'react';
import PedidoList from './components/PedidoList';
import PedidoForm from './components/PedidoForm';
import { getPedidos, createPedido, updatePedido, deletePedido } from './api/pedidosApi';
import './App.css';

function App() {
  const [pedidos, setPedidos] = useState([]);
  const [pedidoEditar, setPedidoEditar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarPedidos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await getPedidos();
      const data = res.data;
      setPedidos(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error al cargar pedidos:', err);
      setPedidos([]);
      setError('Error al cargar los pedidos. Verifique que el backend esté activo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarPedidos();
  }, [cargarPedidos]);

  const handleGuardar = async (form) => {
    try {
      if (pedidoEditar) {
        await updatePedido(pedidoEditar.id, form);
      } else {
        await createPedido(form);
      }
      setPedidoEditar(null);
      cargarPedidos();
    } catch (err) {
      alert('Error al guardar el pedido.');
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm(`¿Eliminar el pedido #${id}?`)) return;
    try {
      await deletePedido(id);
      cargarPedidos();
    } catch (err) {
      alert('Error al eliminar el pedido.');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Cafetería - Gestión de Pedidos</h1>
      </header>

      <main className="app-main">
        <section className="form-section">
          <PedidoForm
            pedidoEditar={pedidoEditar}
            onGuardar={handleGuardar}
            onCancelar={() => setPedidoEditar(null)}
          />
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2>Pedidos ({pedidos.length})</h2>
            <button className="btn btn-secondary" onClick={cargarPedidos}>
              Actualizar
            </button>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <PedidoList
            pedidos={pedidos}
            onEditar={setPedidoEditar}
            onEliminar={handleEliminar}
            loading={loading}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
