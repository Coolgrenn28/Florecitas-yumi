// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Te conozco ", time: 60 },
  { text: " de otra vida", time: 62 },
  { text: "Hoy saldrás por la ventana", time: 68 },
  { text: "Como un puñal", time: 75 },
  { text: "Rasgando las tinieblas", time: 78 },
  { text: "Si te llevo es para que me lleves ouh, uoh", time: 82 },
  { text: "Sin hablar, solo roces", time: 105 },
  { text: "Quiero ver tus ojos rojos", time: 112 },
  { text: "Contaré hasta tres", time: 118  },
  { text: "Y llamaré a tu puerta", time: 122 },
  { text: "Yo te llevo para que me lleves ouh, uoh", time: 127 },
  { text: "Si te llevo", time: 135 },
  { text: "Si te llevo, oh, oh, oh", time: 139.2 },
  { text: "Las aguas movedizas", time: 144.6 },
  { text: "Te llevo para que me lleves", time: 158 },
  { text: "Una vida ", time: 177 },
  { text: "a otra vida", time: 181 },
  { text: "Una vida ", time: 185 },
  { text: "a otra vida", time: 189 },
  { text: "Para que me lleves ouh, ouh", time: 191 },

];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 4
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);