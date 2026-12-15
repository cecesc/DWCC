// P3 - Formulario Guardería Futaba (Validación HTML5 + console.log)
// Al enviarse el formulario ya validado por HTML5:
// 1. Evita la recarga de la página.
// 2. Recoge todos los campos (incluidos los alérgenos seleccionados).
// 3. Muestra por consola el objeto con los datos que se enviarían al servidor.

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const alergias = Array.from(
    document.querySelectorAll('input[name="alergenos"]:checked'),
  ).map((checkbox) => checkbox.value);

  const informacion = {
    Nombre: document.getElementById("nombre").value,
    Edad: document.getElementById("edad").value,
    Direccion: document.getElementById("direccion").value,
    Teléfono: document.getElementById("telefono").value,
    Clase: document.getElementById("clase").value,
    Alergenos: alergias,
  };

  console.log(informacion);
});

formulario.addEventListener("reset", () => {});
