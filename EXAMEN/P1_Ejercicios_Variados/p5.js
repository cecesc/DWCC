// No borres este envoltorio: aísla tus variables del resto de preguntas
(() => {
  console.log("=== Pregunta 5 ===");

  const cesta = [
    { producto: "Chocobi", precio: 1.5, cantidad: 3 },
    { producto: "Pimientos verdes", precio: 2.0, cantidad: 1 },
    { producto: "Cerveza de Hiroshi", precio: 1.2, cantidad: 6 },
    { producto: "Pañales de Himawari", precio: 12.0, cantidad: 1 },
  ];

  // 1. Imprime cada producto junto con su subtotal (precio * cantidad).
  for (const element of cesta) {
    let subtotal = element.precio * element.cantidad;
    cesta.push(subtotal);
  }
  console.log(cesta);

  // 2. Calcula el total de la compra.

  // 3. Si el total supera los 20 €, aplica un 10 % de descuento.
  // 4. Muestra el total final a pagar.
})();
