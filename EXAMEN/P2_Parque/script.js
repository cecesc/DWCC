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

function calcularAleatoriamenteIndiceArray() {
  const indice = Math.floor(Math.random() * girasoles.length);
  return indice;

}



function actualizarContadores() {
  const enParque = girasoles.filter((alumne) => alumne.enParque).length;
  //calcular el número entero de alumnes en casa
  const enCasa = girasoles.length - enParque;
  //actualizar en el DOM el contador de alumnes en el parque
  contadorParque.textContent = enParque;
  //actualizar en el DOM el contador de alumnes en casa
  contadorCasa.textContent = enCasa;
}


  /*
  <div class="tarjeta">
    <img src="../img/shin.webp" alt="Shinchan" />
    <p>Shinchan</p>
    <button type="button" aria-label="Volver a casa: Shinchan"> Volver a casa </button>
  </div>
  */
function crearTarjeta(alumne) {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta");

  tarjeta.innerHTML= `
    <img src="../img/shin.webp" alt="Shinchan" />
    <p>Shinchan</p>
    <button type="button" aria-label="Volver a casa: Shinchan"> Volver a casa </button>
  `;

  boton
  const botonVolver = tarjeta.querySelector("button");
  botonVolver.addEventListener("click", () => {
    unAlumneVuelveACasa(alumne, tarjeta);
    actualizarContadores();
  });
  return tarjeta;
}


function unAlumneVuelveACasa() {
  //Cuando escucho el listener de cada tarjeta:
  //1. enParque -> false
  alumne.enParque = false;
  //2. remove del alumne
  tarjeta.remove();
  //3. actualizarContadores
  actualizarContadores();


}


function unAlumneVuelveAlParque() {
  //1. Comprobar si todos los niños están en el parque
  const todosEnParque = girasoles.every((alumne) => alumne.enParque);
  if (todosEnParque) return;

  //2. calcularIndiceAleatorio
  let indice = calcularAleatoriamenteIndiceArray();
  while (girasoles[indice].enParque) {
    indice = calcularAleatoriamenteIndiceArray();
  }
  const alumne = girasoles[indice];

  //3. enParque -> True
  alumne.enParque = true;

  //4. crearTarjeta
  
  //5. append del alumne
  //6. actualizarContadores
}

//botonLlegada.addEventListener()

actualizarContadores();