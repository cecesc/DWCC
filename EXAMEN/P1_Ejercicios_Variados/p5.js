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
  const cestaModificada = cesta.map((producto) => ({
    ...producto,
    subtotal: producto.precio * producto.cantidad,
  }));

  cestaModificada.forEach((producto) => {
    console.log(`producto: ${producto.producto}`);
    console.log(`precio: ${producto.precio}`);
    console.log(`cantidad: ${producto.cantidad}`);
    console.log(`subtotal: ${producto.subtotal}`);
  });


  // 2. Calcula el total de la compra.
  const precioTotalCesta = cestaModificada.reduce(
    (acc, producto) => acc + producto.subtotal,
    0,
  );

  console.log(`Precio Total Cesta: ${precioTotalCesta}`);


  // 3. Si el total supera los 20 €, aplica un 10 % de descuento.
  const precioFinal =
    precioTotalCesta > 20 ? precioTotalCesta * 0.9 : precioTotalCesta;


  // 4. Muestra el total final a pagar.
    console.log(`Precio Final: ${precioFinal}`);

})();
