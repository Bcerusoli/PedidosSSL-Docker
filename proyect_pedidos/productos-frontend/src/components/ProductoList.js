import React from 'react';

function ProductoList({ productos, loading }) {
  if (loading) {
    return <p className="loading">Cargando productos...</p>;
  }

  if (productos.length === 0) {
    return <p className="empty">No hay pedidos registrados.</p>;
  }

  const totalGeneral = productos.reduce((acc, [, cantidad]) => acc + cantidad, 0);

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad pedida</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(([producto, cantidad]) => (
            <tr key={producto}>
              <td>{producto}</td>
              <td>{cantidad}</td>
            </tr>
          ))}
          <tr className="total">
            <td>Total</td>
            <td>{totalGeneral}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ProductoList;
