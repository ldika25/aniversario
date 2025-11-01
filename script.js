// Lista de imágenes (podés agregar las 21 que tengas)
const imagenes = [
  "img/1.jpg",
  "img/3.jpg",
  "img/4.jpg",
  "img/5.jpg",
  "img/6.jpg",
  "img/7.jpg",
  "img/8.jpg",
  "img/9.jpg",
  "img/2.jpg",
  "img/10.jpg",
  "img/11.jpg",
  "img/12.jpg",
  "img/13.jpg",
  "img/14.jpg",
  "img/15.jpg",
];

const fondo = document.getElementById("fondo");
let indice = 0;

// Mostrar la primera imagen
fondo.style.backgroundImage = `url(${imagenes[indice]})`;

setInterval(() => {
  // Fade out
  fondo.style.opacity = 0;

  setTimeout(() => {
    // Cambiar imagen cuando se termina el fade out
    indice = (indice + 1) % imagenes.length;
    fondo.style.backgroundImage = `url(${imagenes[indice]})`;

    // Fade in
    fondo.style.opacity = 1;
  }, 1000); // 1 segundo (igual que el tiempo del transition)
}, 3000); // cambia cada 5 segundos

// 

const preguntas = [
  {
    texto: "¿Qué día nos conocimos?",
    opciones: ["20/07/22", "21/07/22", "22/07/22"],
    correcta: "21/07/22",
  },
  {
    texto: "¿Qué equipo gano el torneo local de fútbol cuando nos pusimos de novios?",
    opciones: ["Boca Juniors", "Racing Club", "River Plate"],
    correcta: "Boca Juniors",
  },
  {
    texto: "¿Cuantos años en pareja cumplimos el mes pasado?",
    opciones: ["2", "4", "3"],
    correcta: "3",
  },
];

const contenedor = document.querySelector(".preguntas-respuestas");
let indicePregunta = 0;

function mostrarPregunta() {
  contenedor.innerHTML = ""; // Limpia el contenido previo

  if (indicePregunta < preguntas.length) {
    const preguntaActual = preguntas[indicePregunta];

    const h3 = document.createElement("h3");
    h3.textContent = preguntaActual.texto;
    h3.classList.add("pregunta");
    contenedor.appendChild(h3);

    preguntaActual.opciones.forEach((opcion) => {
      const p = document.createElement("p");
      p.textContent = opcion;
      p.classList.add("opcion");
      p.addEventListener("click", () => verificarRespuesta(opcion, p));
      contenedor.appendChild(p);
    });
  } else {
    contenedor.innerHTML = "<h3>🎉 ¡Lo lograste!</h3><br><button class='btn'><a href='pantallaFinal.html'>Leer</a></button>";
  }
}

function verificarRespuesta(opcionSeleccionada, elemento) {
  const preguntaActual = preguntas[indicePregunta];
  const mensaje = document.createElement("div");
  mensaje.classList.add("mensaje");

  if (opcionSeleccionada === preguntaActual.correcta) {
    mensaje.textContent = "✅ ¡Correcto!";
    mensaje.style.color = "limegreen";
    contenedor.appendChild(mensaje);

    // Espera 1 segundo antes de pasar a la siguiente pregunta
    setTimeout(() => {
      indicePregunta++;
      mostrarPregunta();
    }, 1000);
  } else {
    mensaje.textContent = "❌ Seguí intentando";
    mensaje.style.color = "tomato";
    contenedor.appendChild(mensaje);

    // Elimina el mensaje después de 1 segundo
    setTimeout(() => {
      mensaje.remove();
    }, 1000);
  }
}

mostrarPregunta();