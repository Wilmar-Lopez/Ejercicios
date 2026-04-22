/* ============================================================
   VERSIÓN CON ESTILOS - RESULTADOS EN PANTALLA
   ============================================================ */

const productos = [
  { nombre: "Laptop", precio: 1200, cantidad: 5 },
  { nombre: "Mouse", precio: 25, cantidad: 20 },
  { nombre: "Teclado", precio: 45, cantidad: 15 },
  { nombre: "Monitor", precio: 300, cantidad: 7 },
  { nombre: "USB", precio: 10, cantidad: 50 } 
];

// Agregar estilos CSS
document.body.innerHTML = `
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
      background-color: #f5f5f5;
    }
    h1 {
      color: #333;
      text-align: center;
      background-color: #4CAF50;
      color: white;
      padding: 20px;
      border-radius: 10px;
    }
    h2 {
      color: #2196F3;
      margin-top: 30px;
      border-bottom: 2px solid #2196F3;
      padding-bottom: 10px;
    }
    h3 {
      color: #FF9800;
      margin-top: 20px;
    }
    pre {
      background-color: #2d2d2d;
      color: #f8f8f2;
      padding: 15px;
      border-radius: 8px;
      overflow-x: auto;
      font-family: 'Courier New', monospace;
    }
    hr {
      border: 1px solid #ddd;
      margin: 20px 0;
    }
    .resultado {
      margin: 10px 0;
    }
  </style>
  <h1>📊 RESULTADOS DE LOS EJERCICIOS</h1>
`;

function mostrarResultado(titulo, resultado) {
  document.body.innerHTML += `<h3>📌 ${titulo}</h3>`;
  document.body.innerHTML += `<pre>${JSON.stringify(resultado, null, 2)}</pre>`;
  document.body.innerHTML += `<hr>`;
}

/* ============================================================
   EJERCICIO 1: OPERACIONES BASICAS
   ============================================================ */

document.body.innerHTML += `<h2>📝 EJERCICIO 1: OPERACIONES BÁSICAS</h2>`;

// 1. map - nombres en mayúscula
const nombresMayuscula = productos.map(p => p.nombre.toUpperCase());
mostrarResultado("1.1 - Nombres en mayúscula (map)", nombresMayuscula);

// 2. filter - productos con precio menor a 50
const precioMenor50 = productos.filter(p => p.precio < 50);
mostrarResultado("1.2 - Productos con precio menor a 50 (filter)", precioMenor50);

// 3. find - buscar producto "Monitor"
const monitor = productos.find(p => p.nombre === "Monitor");
mostrarResultado("1.3 - Producto 'Monitor' (find)", monitor);

// Pregunta adicional
const noExiste = productos.find(p => p.nombre === "Tablet");
mostrarResultado("1.4 - Producto que no existe (Tablet) → undefined", noExiste);

/* ============================================================
   EJERCICIO 2: ANALISIS DE INVENTARIO
   ============================================================ */

document.body.innerHTML += `<h2>📊 EJERCICIO 2: ANÁLISIS DEL INVENTARIO</h2>`;

// 1. Filtrar productos con cantidad menor a 10
const bajoStock = productos.filter(p => p.cantidad < 10);
mostrarResultado("2.1 - Productos con bajo stock (cantidad < 10)", bajoStock);

// 2. Usar map para crear objetos con nombre y valorTotal
const bajoStockDetalle = bajoStock.map(p => ({
  nombre: p.nombre,
  valorTotal: p.precio * p.cantidad
}));
mostrarResultado("2.2 - Detalle: nombre + valorTotal (precio × cantidad)", bajoStockDetalle);

// 3. Usar reduce para calcular el valor total
const totalBajoStock = bajoStock.reduce((acc, p) => {
  return acc + (p.precio * p.cantidad);
}, 0);
mostrarResultado("2.3 - Valor total de productos con bajo stock (reduce)", totalBajoStock);

/* ============================================================
   EJERCICIO 3: USO AVANZADO DE REDUCE
   ============================================================ */

document.body.innerHTML += `<h2>🚀 EJERCICIO 3: USO AVANZADO DE REDUCE</h2>`;

// 1. Valor total de todo el inventario
const valorTotalInventario = productos.reduce((acc, p) => {
  return acc + (p.precio * p.cantidad);
}, 0);
mostrarResultado("3.1 - Valor total de TODO el inventario", valorTotalInventario);

// 2. Producto con mayor cantidad
const mayorCantidad = productos.reduce((max, p) => {
  return (p.cantidad > max.cantidad) ? p : max;
});
mostrarResultado("3.2 - Producto con MAYOR cantidad en stock", mayorCantidad);

// 3. Clasificar en caros y baratos
const clasificados = productos.reduce((acc, p) => {
  if (p.precio > 100) {
    acc.caros.push(p);
  } else {
    acc.baratos.push(p);
  }
  return acc;
}, { caros: [], baratos: [] });
mostrarResultado("3.3 - Clasificación: Caros (>100) vs Baratos (≤100)", clasificados);

/* ============================================================
   RETO EXTRA
   ============================================================ */

document.body.innerHTML += `<h2>⭐ RETO EXTRA</h2>`;

const nombresMasDe10 = productos.reduce((acc, p) => {
  if (p.cantidad > 10) {
    acc.push(p.nombre);
  }
  return acc;
}, []);
mostrarResultado("Nombres de productos con MÁS de 10 unidades", nombresMasDe10);

// Mensaje final
document.body.innerHTML += `<h2 style="color: green; text-align: center;">✅ ¡EJERCICIOS COMPLETADOS CON ÉXITO!</h2>`;