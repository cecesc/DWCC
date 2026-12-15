const protagonista = "Shinnosuke"; // No debe poder reasignarse nunca

function contarChocobis() {
  for (var i = 0; i < 3; i++) {
    // Debe seguir existiendo en el console.log("1:") tras el for
    let mensaje = "Chocobi " + i; // Solo debe existir dentro del bloque for
  }

  console.log("1:", i);
  //console.log("2:", mensaje); // Línea A
}

contarChocobis();

// console.log("3:", i);       // Línea B
// protagonista = "Kazama"; // Línea C

/*
  CONTESTA RAZONANDO EN ESTE COMENTARIO:
  Para `mensaje`, se acepta cualquier declaración con ámbito de bloque.
  a) ¿Qué muestra por consola en "1:"?
  3

  b) ¿Por qué la Línea A daría error, mientras que "1:" sí funciona?
  porque mensaje deja de existir cuando acaba el bucle

  c) Si `i` sobrevive al `for`, ¿por qué la Línea B también daría error?
  porque esta fuera de la función
  
  d) ¿Qué ocurre si descomentamos la Línea C y por qué?
  Daría un error porque no puede reasignarse a a ese nombre
*/
