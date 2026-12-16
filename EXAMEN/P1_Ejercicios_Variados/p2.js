// No borres este envoltorio: aísla tus variables del resto de preguntas
(() => {
  console.log("=== Pregunta 2 ===");

  // Crea presentarPersonaje(nombre, clase, comidaFavorita) con los valores por defecto indicados.
  function presentarPersonaje(nombre ="Shinnosuke", clase = "Girasoles", comidaFavorita = "Chocobi") {

    return `Hola, soy ${nombre}, voy a la clase ${clase} y me encanta comer ${comidaFavorita}.`;
  }

  console.log(presentarPersonaje());
  console.log(presentarPersonaje("Kazama", "Girasoles"));
  //console.log(presentarPersonaje("Nevado", undefined, "croquetas"));

  /*
    Indica qué devuelve cada llamada:
    1. Hola, soy Shinnosuke, voy a la clase Girasoles y me encanta comer Chocobi.
    2. Hola, soy Kazama, voy a la clase Girasoles y me encanta comer Chocobi.
    2. Hola, soy Nevado, voy a la clase Girasoles y me encanta comer croquetas.
    3. 
  */
})();
