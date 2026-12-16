// No borres este envoltorio: aísla tus variables del resto de preguntas
(() => {
  console.log("=== Pregunta 6 ===");

  const shinChan = {
    nombre: "Shinnosuke",
    edad: 5,
    mascota: "Nevado",
    traje: "camiseta roja"
  };

  // Crea un objeto nuevo llamado `ultraheroeShinChan` a partir de `shinChan` sin modificar el original que:
  // - Conserve el resto de propiedades,
  // - Cambie `traje` a "traje de Ultrahéroe",
  // - Añada la propiedad `poder: "Rayo Ultrahéroe"`.
  // Comprueba que `shinChan.traje` sigue valiendo "camiseta roja".
    const ultraheroeShinChan = {
    ...shinChan,
    traje: "traje de Ultrahéroe",
    poder: "Rayo Ultrahéroe",
  };

  console.log(ultraheroeShinChan);
  console.log("Traje Original", shinChan.traje);
})();
