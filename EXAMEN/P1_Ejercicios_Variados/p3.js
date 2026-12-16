// No borres este envoltorio: aísla tus variables del resto de preguntas
(() => {
  console.log("=== Pregunta 3 ===");

  // Condición obligatoria: utiliza un método de selección del DOM distinto en cada apartado.
  // 1. Selecciona la sección completa de la guardería y cambia style.backgroundColor al rosa de Nené ("#f39eb6").
  const selecion = document.getElementById("#guarderia");
  selecion.style.backgroundColor ="#f39eb6"

  // 2. Selecciona el encabezado y cambia su texto a "Ejército de Kasukabe".
  const encabezado = document.getElementsByTagName("h2")[0];
  encabezado.textContent = "Ejército de Kasukabe";

  // 3. Selecciona todos los alumnos y muestra por consola cuántos son.
  const alumnos = selecion.getElementsByClassName("alumno")
  console.log(alumnos.length);

  // 4. Selecciona únicamente a la alumna con el atributo n-faltas="3" y muestra su nombre por consola.
  const falta = selecion.querySelector('[n-faltas="3"]');
  console.log(falta.textContent);
})();
