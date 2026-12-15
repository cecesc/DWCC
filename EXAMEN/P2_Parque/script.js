// P2 - Niños en el Parque de Kasukabe (Vanilla JS en local)

const girasoles = [
  { nombre: "Boochan", img: "../img/boo.webp", enParque: false },
  { nombre: "Masao", img: "../img/masao.webp", enParque: false },
  { nombre: "Kazama", img: "../img/kaza.webp", enParque: false },
  { nombre: "Nene", img: "../img/nene.webp", enParque: false },
  { nombre: "Shinchan", img: "../img/shin.webp", enParque: false }
];

const contenedor = document.querySelector(".tarjetas-container");
const botonLlegada = document.querySelector(".boton-parque");
const contadorCasa = document.querySelector(".contador-casa");
const contadorParque = document.querySelector(".contador-parque");

// Usa estas referencias para gestionar las tarjetas, los eventos y los contadores.
