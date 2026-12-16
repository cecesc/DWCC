// No borres este envoltorio: aísla tus variables del resto de preguntas
(() => {
  const paradasBus = [
    { parada: "Parque de Kasukabe", zona: "Norte", orden: 10, ninos: 3, recogido: false },
    { parada: "Estación de Kasukabe", zona: "Sur", orden: 1, ninos: 4, recogido: false },
    { parada: "Supermercado", zona: "Norte", orden: 1, ninos: 5, recogido: true },
    { parada: "Casa de Shinnosuke", zona: "Norte", orden: 2, ninos: 2, recogido: false }
  ];

  function prepararRuta(zona) {
    // Devuelve { paradas, ninos } para esta zona sin modificar paradasBus.
    //filter
    const paradasFiltradas = paradasBus.filter((item) => item.zona === zona && !item.recogido)
    //sort
    .sort((a, b) => a.orden - b.orden);
    //reduce?
    const paradas = paradasFiltradas.map((item) => item.parada);
    const ninos = paradasFiltradas.reduce((total, item) => total + item.ninos, 0);
  return { paradas, ninos };

  }
  console.log()
  // Al pulsar #probar-ruta, lee #zona, llama a prepararRuta y muestra el resultado en #salida-ruta.
})();
