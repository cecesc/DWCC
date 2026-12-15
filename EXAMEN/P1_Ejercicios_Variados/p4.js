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
  const notasCorregidas = notas;

  if (notasCorregidas.notas >= 5) {
    notasCorregidas.forEach(notasCorregidas.push("resultado: 'Aprobado'"));
  } else {
    notasCorregidas.forEach(notasCorregidas.push("resultado: 'Suspenso'"));
  }

  // 2. Recorre `notasCorregidas` con un bucle para mostrar todas las propiedades y valores de cada alumno.
  for (const notas of notasCorregidas) {
    console.log(notas);
  }
})();
