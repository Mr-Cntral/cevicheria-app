// ─── INVENTARIO ───────────────────────────────────────────────────────────────
export const inventario = [
  { id: 1, nombre: 'Pescado fresco', categoria: 'Mariscos', stock: 12, unidad: 'kg', costoUnitario: 18.5, minStock: 10 },
  { id: 2, nombre: 'Camarones', categoria: 'Mariscos', stock: 4, unidad: 'kg', costoUnitario: 32.0, minStock: 8 },
  { id: 3, nombre: 'Pulpo', categoria: 'Mariscos', stock: 3, unidad: 'kg', costoUnitario: 28.0, minStock: 5 },
  { id: 4, nombre: 'Conchas negras', categoria: 'Mariscos', stock: 2, unidad: 'kg', costoUnitario: 45.0, minStock: 5 },
  { id: 5, nombre: 'Limón', categoria: 'Verduras', stock: 25, unidad: 'kg', costoUnitario: 2.5, minStock: 15 },
  { id: 6, nombre: 'Cebolla roja', categoria: 'Verduras', stock: 18, unidad: 'kg', costoUnitario: 1.8, minStock: 10 },
  { id: 7, nombre: 'Ají limo', categoria: 'Verduras', stock: 6, unidad: 'kg', costoUnitario: 8.0, minStock: 3 },
  { id: 8, nombre: 'Culantro', categoria: 'Verduras', stock: 2, unidad: 'atado', costoUnitario: 1.0, minStock: 5 },
  { id: 9, nombre: 'Arroz extra', categoria: 'Abarrotes', stock: 50, unidad: 'kg', costoUnitario: 3.2, minStock: 20 },
  { id: 10, nombre: 'Aceite vegetal', categoria: 'Abarrotes', stock: 8, unidad: 'lt', costoUnitario: 6.5, minStock: 5 },
  { id: 11, nombre: 'Ajo molido', categoria: 'Condimentos', stock: 3, unidad: 'kg', costoUnitario: 12.0, minStock: 2 },
  { id: 12, nombre: 'Sal de mesa', categoria: 'Condimentos', stock: 10, unidad: 'kg', costoUnitario: 1.2, minStock: 3 },
  { id: 13, nombre: 'Camote', categoria: 'Verduras', stock: 20, unidad: 'kg', costoUnitario: 2.0, minStock: 10 },
  { id: 14, nombre: 'Choclo', categoria: 'Verduras', stock: 30, unidad: 'und', costoUnitario: 0.8, minStock: 15 },
  { id: 15, nombre: 'Leche evaporada', categoria: 'Lácteos', stock: 24, unidad: 'lata', costoUnitario: 3.5, minStock: 12 },
];

// ─── COMPRAS ──────────────────────────────────────────────────────────────────
export const compras = [
  { id: 1, proveedor: 'Pescados El Puerto', fecha: '2026-04-21', total: 420.0, items: 4, estado: 'Recibido' },
  { id: 2, proveedor: 'Verduras Don Carlos', fecha: '2026-04-21', total: 85.5, items: 6, estado: 'Recibido' },
  { id: 3, proveedor: 'Mariscos La Bahía', fecha: '2026-04-20', total: 310.0, items: 3, estado: 'Recibido' },
  { id: 4, proveedor: 'Distribuidora Lima', fecha: '2026-04-20', total: 195.0, items: 8, estado: 'Recibido' },
  { id: 5, proveedor: 'Pescados El Puerto', fecha: '2026-04-19', total: 380.0, items: 5, estado: 'Recibido' },
  { id: 6, proveedor: 'Lácteos Andina', fecha: '2026-04-18', total: 120.0, items: 3, estado: 'Recibido' },
  { id: 7, proveedor: 'Verduras Don Carlos', fecha: '2026-04-17', total: 92.0, items: 7, estado: 'Recibido' },
  { id: 8, proveedor: 'Mariscos La Bahía', fecha: '2026-04-15', total: 450.0, items: 4, estado: 'Recibido' },
];

// ─── MESAS ────────────────────────────────────────────────────────────────────
export const mesas = [
  { id: 1, nombre: 'Mesa 1', estado: 'ocupada', personas: 4, pedidos: 3, total: 145.0, tiempo: '00:45' },
  { id: 2, nombre: 'Mesa 2', estado: 'libre', personas: 0, pedidos: 0, total: 0, tiempo: null },
  { id: 3, nombre: 'Mesa 3', estado: 'reservada', personas: 6, pedidos: 0, total: 0, tiempo: '19:30' },
  { id: 4, nombre: 'Mesa 4', estado: 'ocupada', personas: 2, pedidos: 2, total: 78.0, tiempo: '01:10' },
  { id: 5, nombre: 'Mesa 5', estado: 'libre', personas: 0, pedidos: 0, total: 0, tiempo: null },
  { id: 6, nombre: 'Mesa 6', estado: 'ocupada', personas: 5, pedidos: 5, total: 230.0, tiempo: '00:20' },
  { id: 7, nombre: 'Mesa 7', estado: 'libre', personas: 0, pedidos: 0, total: 0, tiempo: null },
  { id: 8, nombre: 'Mesa 8', estado: 'reservada', personas: 8, pedidos: 0, total: 0, tiempo: '20:00' },
  { id: 9, nombre: 'Mesa 9', estado: 'libre', personas: 0, pedidos: 0, total: 0, tiempo: null },
  { id: 10, nombre: 'Mesa 10', estado: 'ocupada', personas: 3, pedidos: 4, total: 162.0, tiempo: '00:55' },
  { id: 11, nombre: 'Mesa 11', estado: 'libre', personas: 0, pedidos: 0, total: 0, tiempo: null },
  { id: 12, nombre: 'Mesa 12', estado: 'libre', personas: 0, pedidos: 0, total: 0, tiempo: null },
];

export const pedidosMesa = [
  { id: 1, plato: 'Ceviche clásico', cantidad: 2, precio: 35.0, subtotal: 70.0 },
  { id: 2, plato: 'Causa rellena', cantidad: 1, precio: 22.0, subtotal: 22.0 },
  { id: 3, plato: 'Chicha morada 1L', cantidad: 2, precio: 12.0, subtotal: 24.0 },
  { id: 4, plato: 'Leche de tigre', cantidad: 1, precio: 18.0, subtotal: 18.0 },
];

// ─── VENTAS ───────────────────────────────────────────────────────────────────
export const ventas = [
  { id: 1, fecha: '2026-04-21', hora: '13:45', mesa: 'Mesa 3', total: 145.0, metodo: 'Tarjeta', items: 5 },
  { id: 2, fecha: '2026-04-21', hora: '13:10', mesa: 'Mesa 7', total: 92.5, metodo: 'Efectivo', items: 3 },
  { id: 3, fecha: '2026-04-21', hora: '12:55', mesa: 'Mesa 1', total: 210.0, metodo: 'Yape', items: 7 },
  { id: 4, fecha: '2026-04-21', hora: '12:30', mesa: 'Mesa 5', total: 78.0, metodo: 'Efectivo', items: 2 },
  { id: 5, fecha: '2026-04-21', hora: '12:00', mesa: 'Mesa 9', total: 185.5, metodo: 'Tarjeta', items: 6 },
  { id: 6, fecha: '2026-04-20', hora: '14:20', mesa: 'Mesa 2', total: 124.0, metodo: 'Yape', items: 4 },
  { id: 7, fecha: '2026-04-20', hora: '13:45', mesa: 'Mesa 6', total: 268.0, metodo: 'Tarjeta', items: 9 },
  { id: 8, fecha: '2026-04-20', hora: '13:00', mesa: 'Mesa 4', total: 95.0, metodo: 'Efectivo', items: 3 },
  { id: 9, fecha: '2026-04-19', hora: '14:10', mesa: 'Mesa 8', total: 312.0, metodo: 'Tarjeta', items: 10 },
  { id: 10, fecha: '2026-04-19', hora: '13:30', mesa: 'Mesa 1', total: 88.5, metodo: 'Efectivo', items: 3 },
];

export const detalleVenta = [
  { plato: 'Ceviche clásico', cantidad: 2, precio: 35.0, subtotal: 70.0 },
  { plato: 'Arroz con mariscos', cantidad: 1, precio: 48.0, subtotal: 48.0 },
  { plato: 'Chicha morada 1L', cantidad: 2, precio: 12.0, subtotal: 24.0 },
  { plato: 'Leche de tigre', cantidad: 1, precio: 18.0, subtotal: 18.0 },
  { plato: 'Postre suspiro', cantidad: 1, precio: 15.0, subtotal: 15.0 },
];

// ─── RECETAS ──────────────────────────────────────────────────────────────────
export const recetas = [
  {
    id: 1, nombre: 'Ceviche Clásico', categoria: 'Entradas', precio: 35.0, costoEstimado: 14.2,
    margen: 59.4, porciones: 1,
    ingredientes: [
      { nombre: 'Pescado fresco', cantidad: 0.25, unidad: 'kg', costo: 4.63 },
      { nombre: 'Limón', cantidad: 0.3, unidad: 'kg', costo: 0.75 },
      { nombre: 'Cebolla roja', cantidad: 0.15, unidad: 'kg', costo: 0.27 },
      { nombre: 'Ají limo', cantidad: 0.02, unidad: 'kg', costo: 0.16 },
      { nombre: 'Culantro', cantidad: 0.05, unidad: 'atado', costo: 0.05 },
      { nombre: 'Sal, pimienta', cantidad: 1, unidad: 'pizca', costo: 0.10 },
    ],
  },
  {
    id: 2, nombre: 'Arroz con Mariscos', categoria: 'Fondos', precio: 48.0, costoEstimado: 18.5,
    margen: 61.5, porciones: 1,
    ingredientes: [
      { nombre: 'Arroz extra', cantidad: 0.3, unidad: 'kg', costo: 0.96 },
      { nombre: 'Camarones', cantidad: 0.15, unidad: 'kg', costo: 4.80 },
      { nombre: 'Pulpo', cantidad: 0.1, unidad: 'kg', costo: 2.80 },
      { nombre: 'Conchas negras', cantidad: 0.1, unidad: 'kg', costo: 4.50 },
      { nombre: 'Aceite vegetal', cantidad: 0.05, unidad: 'lt', costo: 0.33 },
      { nombre: 'Ajo molido', cantidad: 0.02, unidad: 'kg', costo: 0.24 },
    ],
  },
  {
    id: 3, nombre: 'Jalea Mixta', categoria: 'Fondos', precio: 55.0, costoEstimado: 22.0,
    margen: 60.0, porciones: 1,
    ingredientes: [
      { nombre: 'Pescado fresco', cantidad: 0.2, unidad: 'kg', costo: 3.70 },
      { nombre: 'Camarones', cantidad: 0.1, unidad: 'kg', costo: 3.20 },
      { nombre: 'Pulpo', cantidad: 0.1, unidad: 'kg', costo: 2.80 },
      { nombre: 'Aceite vegetal', cantidad: 0.3, unidad: 'lt', costo: 1.95 },
      { nombre: 'Limón', cantidad: 0.1, unidad: 'kg', costo: 0.25 },
    ],
  },
  {
    id: 4, nombre: 'Leche de Tigre', categoria: 'Entradas', precio: 18.0, costoEstimado: 6.5,
    margen: 63.9, porciones: 1,
    ingredientes: [
      { nombre: 'Pescado fresco', cantidad: 0.1, unidad: 'kg', costo: 1.85 },
      { nombre: 'Limón', cantidad: 0.15, unidad: 'kg', costo: 0.38 },
      { nombre: 'Ají limo', cantidad: 0.01, unidad: 'kg', costo: 0.08 },
      { nombre: 'Leche evaporada', cantidad: 0.5, unidad: 'lata', costo: 1.75 },
      { nombre: 'Culantro', cantidad: 0.03, unidad: 'atado', costo: 0.03 },
    ],
  },
  {
    id: 5, nombre: 'Tiradito', categoria: 'Entradas', precio: 38.0, costoEstimado: 15.0,
    margen: 60.5, porciones: 1,
    ingredientes: [
      { nombre: 'Pescado fresco', cantidad: 0.25, unidad: 'kg', costo: 4.63 },
      { nombre: 'Limón', cantidad: 0.2, unidad: 'kg', costo: 0.50 },
      { nombre: 'Ají limo', cantidad: 0.02, unidad: 'kg', costo: 0.16 },
      { nombre: 'Leche evaporada', cantidad: 0.25, unidad: 'lata', costo: 0.88 },
    ],
  },
  {
    id: 6, nombre: 'Chicharrón de Pescado', categoria: 'Entradas', precio: 32.0, costoEstimado: 11.0,
    margen: 65.6, porciones: 1,
    ingredientes: [
      { nombre: 'Pescado fresco', cantidad: 0.25, unidad: 'kg', costo: 4.63 },
      { nombre: 'Aceite vegetal', cantidad: 0.3, unidad: 'lt', costo: 1.95 },
      { nombre: 'Limón', cantidad: 0.1, unidad: 'kg', costo: 0.25 },
      { nombre: 'Ajo molido', cantidad: 0.02, unidad: 'kg', costo: 0.24 },
    ],
  },
];

// ─── KPIs RESUMEN ─────────────────────────────────────────────────────────────
export const kpiData = {
  ventasHoy: 711.0,
  ventasSemana: 4820.5,
  ventasMes: 18640.0,
  comprasHoy: 505.5,
  comprasSemana: 1632.5,
  comprasMes: 6340.0,
  utilidadMes: 12300.0,
  ticketPromedio: 142.5,
  mesasOcupadas: 4,
  mesasTotal: 12,
  productosStockBajo: 5,
  platosVendidosHoy: 38,
};

export const topPlatos = [
  { nombre: 'Ceviche Clásico', vendidos: 142, ingresos: 4970.0 },
  { nombre: 'Arroz con Mariscos', vendidos: 98, ingresos: 4704.0 },
  { nombre: 'Leche de Tigre', vendidos: 87, ingresos: 1566.0 },
  { nombre: 'Jalea Mixta', vendidos: 65, ingresos: 3575.0 },
  { nombre: 'Tiradito', vendidos: 54, ingresos: 2052.0 },
];

export const reporteMensual = {
  ingresosDiarios: [420, 685, 590, 810, 740, 920, 1050, 780, 650, 880, 710, 940, 820, 760],
  egresosDiarios: [310, 420, 380, 510, 420, 580, 640, 490, 410, 550, 430, 580, 510, 480],
  ventasPorMetodo: [
    { metodo: 'Efectivo', porcentaje: 35, monto: 6524 },
    { metodo: 'Tarjeta', porcentaje: 42, monto: 7829 },
    { metodo: 'Yape/Plin', porcentaje: 23, monto: 4287 },
  ],
  insumosConsumidos: [
    { nombre: 'Pescado fresco', cantidad: '45 kg', costo: 832.5 },
    { nombre: 'Limón', cantidad: '38 kg', costo: 95.0 },
    { nombre: 'Camarones', cantidad: '22 kg', costo: 704.0 },
    { nombre: 'Arroz extra', cantidad: '120 kg', costo: 384.0 },
    { nombre: 'Cebolla roja', cantidad: '30 kg', costo: 54.0 },
  ],
};
