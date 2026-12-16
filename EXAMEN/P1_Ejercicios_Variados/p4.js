// No borres este envoltorio: aísla tus variables del resto de preguntas
(() => {
  console.log("=== Pregunta 4 ===");

  const notas = [
    { nombre: "Shinnosuke", nota: 2 },
    { nombre: "Kazama", nota: 9 },
    { nombre: "Nené", nota: 5 },
    { nombre: "Masao", nota: 4.5 },
    { nombre: "Bo-chan", nota: 8 },
  ];

  // 1. Crea `notasCorregidas` sin modificar `notas` ni sus objetos. Añade a cada copia
  //    la propiedad `resultado`:  si la nota es 5 o superior; "Suspenso" si es inferior.
  const notasCorregidas = notas.map((alumne) => ({
    ...alumne, 
    resultado: alumne.nota >= 5 ? "Aprobado" : "Suspenso",
  })) ;

  // 2. Recorre `notasCorregidas` con un bucle para mostrar todas las propiedades y valores de cada alumno.
    notasCorregidas.forEach((alumne) => {
      console.log(`nombre: ${alumne.nombre}`);
      console.log(`nota: ${alumne.nota}`);
      console.log(`resultado: ${alumne.resultado}`);

    });

})();
