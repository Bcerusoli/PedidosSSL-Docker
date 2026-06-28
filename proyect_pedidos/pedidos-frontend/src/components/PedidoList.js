import React from 'react';

const ESTADO_COLORS = {
  PENDIENTE: '#f59e0b',
  PREPARANDO: '#3b82f6',
  ENTREGADO: '#10b981',
};

function PedidoList({ pedidos, onEditar, onEliminar, loading }) {
  if (loading) {
    return <p className="loading">Cargando pedidos...</p>;
  }

  if (pedidos.length === 0) {
    return <p className="empty">No hay pedidos registrados.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Cliente</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.cliente}</td>
              <td>{p.producto}</td>
              <td>{p.cantidad}</td>
              <td>
                <span
                  className="badge"
                  style={{ backgroundColor: ESTADO_COLORS[p.estado] || '#6b7280' }}
                >
                  {p.estado}
                </span>
              </td>
              <td>
                <button className="btn btn-sm btn-edit" onClick={() => onEditar(p)}>
                  Editar
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => onEliminar(p.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PedidoList;
