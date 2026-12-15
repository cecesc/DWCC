// No borres este envoltorio: aísla tus variables del resto de preguntas
(() => {
  console.log("=== Pregunta 3 ===");

  // Condición obligatoria: utiliza un método de selección del DOM distinto en cada apartado.
  // 1. Selecciona la sección completa de la guardería y cambia style.backgroundColor al rosa de Nené ("#f39eb6").
  //const selecion = document.querySelectorAll("#guarderia");

  // 2. Selecciona el encabezado y cambia su texto a "Ejército de Kasukabe".
  const encabezado = document.querySelector("h2");
  encabezado.textContent = "Ejército de Kasukabe";

  // 3. Selecciona todos los alumnos y muestra por consola cuántos son.
  const alumnos = document.querySelectorAll(".alumno");
  console.log(alumnos.length);

  // 4. Selecciona únicamente a la alumna con el atributo n-faltas="3" y muestra su nombre por consola.
  const falta = document.getElementsByTagName("n-faltas");
  console.log(falta.textContent);
})();
