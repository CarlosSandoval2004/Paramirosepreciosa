// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Si tu corazón ya te dijo algo mejor, no lo quiero escuchar", time: 17 },
  { text: "Sé que tiene confusión del futuro de este amor, no lo puedes negar", time: 25 },
  { text: "Es que así me quieres tú, es que así te quiero yo, sólo debes confiar", time: 33 },
  { text: "Porque tú eres lo mejor, que en mi vida sucedió, yo te voy a esperar", time: 41 },
  { text: "Es imposible que termine nuestro amor, no se ha agotado lo que sentimos los dos", time: 51 },
  { text: "Aún no se acaba aunque me escondas por dolor", time: 60 },
  { text: "Aún me haces falta a donde, a donde quiera que yo voy", time: 64 },
  { text: "Cuando el corazón se vuelva a sentir mejor, no tienes que dudar", time: 76 },
  { text: "Sé que así somos tú y yo, como imanes del amor, y eso no se puede evitar", time: 84 },
  { text: "Es que así me quieres tú, es que así te quiero yo, sólo debes confiar", time: 93 },
  { text: "Porque tú eres lo mejor que en mi vida sucedió, yo te voy a esperar", time: 101 },
  { text: "Es imposible que termine nuestro amor, no se ha agotado lo que sentimos los dos", time: 110 },
  { text: "Aún no se acaba aunque me escondas por dolor", time: 118 },
  { text: "Aún me haces falta a donde quiera que yo voy", time: 123 },
  { text: "Es imposible que termine nuestro amor, no se ha agotado lo que sentimos los dos", time: 127 },
  { text: "Aún no se acaba aunque me escondas por dolor", time: 135 },
  { text: "Aún me haces falta a donde quiera que yo voy", time: 139 },
  { text: "A donde quiera que yo voy", time: 147 },
  { text: "Es imposible que termine nuestro amor, no se ha agotado lo que sentimos los dos", time: 167 },
  { text: "Aún no se acaba aunque me escondas por dolor", time: 175 },
  { text: "Aún me haces falta a donde, a donde quiera que yo voy", time: 179 },
  { text: "Es imposible que termine nuestro amor, no se ha agotado lo que sentimos los dos", time: 182 },
  { text: "Aún no se acaba aunque me escondas por dolor, Aún me haces falta a donde", time: 191 },
  { text: "A donde quiera que yo voy, los Imanes somos, somos tú y yo", time: 195 },
  { text: "Los imanes somos los dos", time: 203 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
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