import axios from 'axios';

// Nginx proxies /api/pedidos/ → http://backend-crud:8080/
// So /api/pedidos/pedidos → http://backend-crud:8080/pedidos
const BASE = '/api/pedidos/pedidos';

export const getPedidos = () => axios.get(BASE);
