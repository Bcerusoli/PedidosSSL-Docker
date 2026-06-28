import React, { useState, useEffect } from 'react';

const ESTADOS = ['PENDIENTE', 'PREPARANDO', 'ENTREGADO'];

const initialState = {
  cliente: '',
  producto: '',
  cantidad: 1,
  estado: 'PENDIENTE',
};

function PedidoForm({ pedidoEditar, onGuardar, onCancelar }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (pedidoEditar) {
      setForm(pedidoEditar);
    } else {
      setForm(initialState);
    }
  }, [pedidoEditar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: name === 'cantidad' ? Number(value) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onGuardar(form);
  };

  return (
    <div className="form-card">
      <h2>{pedidoEditar ? 'Editar Pedido' : 'Nuevo Pedido'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Cliente</label>
          <input
            type="text"
            name="cliente"
            value={form.cliente}
            onChange={handleChange}
            required
            placeholder="Nombre del cliente"
          />
        </div>
        <div className="form-group">
          <label>Producto</label>
          <input
            type="text"
            name="producto"
            value={form.producto}
            onChange={handleChange}
            required
            placeholder="Producto pedido"
          />
        </div>
        <div className="form-group">
          <label>Cantidad</label>
          <input
            type="number"
            name="cantidad"
            value={form.cantidad}
            onChange={handleChange}
            min="1"
            required
          />
        </div>
        <div className="form-group">
          <label>Estado</label>
          <select name="estado" value={form.estado} onChange={handleChange}>
            {ESTADOS.map((e) => (
              <option key={e} value={e}>{e}</option>
            ))}
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Guardar</button>
          {pedidoEditar && (
            <button type="button" className="btn btn-secondary" onClick={onCancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default PedidoForm;
