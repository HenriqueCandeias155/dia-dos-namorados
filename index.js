// script.js

const frases = [
  "princesa, seu amor é o maior presente da minha vida ❤️",
  "Cada momento com você se torna uma lembrança especial🌷",
  "Meu coração encontrou em você o que sempre procurou 💖",
  "Feliz Dia dos Namorados! Minha gatinha 🌹"
];

const imagens = [
  "ela.png",
  "aviao.png",
  "rodeio.png",

  "caminhonete.png",

  "roxo.png"
  
  
];

let indice = 0;

function trocarConteudo() {

   // toca o áudio
  document.getElementById("musica").play();

  indice++;

  if (indice >= frases.length) {
    indice = 0;
  }

  document.getElementById("frase").innerText = frases[indice];
  document.getElementById("foto").src = imagens[indice];
}

 
// Também troca ao clicar na imagem
document.getElementById("foto").addEventListener("click", trocarConteudo);