import axios from 'axios';

// Nginx proxies /api/pedidos/ → http://backend-crud:8080/
// So /api/pedidos/pedidos → http://backend-crud:8080/pedidos
const BASE = '/api/pedidos/pedidos';

export const getPedidos = () => axios.get(BASE);
export const getPedido = (id) => axios.get(`${BASE}/${id}`);
export const createPedido = (pedido) => axios.post(BASE, pedido);
export const updatePedido = (id, pedido) => axios.put(`${BASE}/${id}`, pedido);
export const deletePedido = (id) => axios.delete(`${BASE}/${id}`);
