/* CONTADOR */
const inicio = new Date("2021-12-10T00:00:00");

function atualizarContador() {
  const agora = new Date();
  const diff = agora - inicio;

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);

  document.getElementById("contador").innerHTML =
    `⏳ Estamos juntos há <strong>${dias}</strong> dias,
     <strong>${horas}</strong> horas e
     <strong>${minutos}</strong> minutos 💕`;
}

setInterval(atualizarContador, 1000);
atualizarContador();

/* CARROSSEL */
const imagens = document.querySelectorAll('.carrossel img');
let index = 0;

setInterval(() => {
  imagens[index].classList.remove('ativo');
  index = (index + 1) % imagens.length;
  imagens[index].classList.add('ativo');
}, 3000);
