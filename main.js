/*function Pom() {
    document.querySelector('#som_tecla_pom').play();
}
function Clap() {
    document.querySelector('#som_tecla_clap').play();
}
function Tim() {
    document.querySelector('#som_tecla_tim').play();
}
function Puff() {
    document.querySelector('#som_tecla_puf').play();
}
function Splash() {
    document.querySelector('#som_tecla_splash').play();
}
function Toim() {
    document.querySelector('#som_tecla_toim').play();
}
function Psh() {
    document.querySelector('#som_tecla_psh').play();
}
function Tic() {
    document.querySelector('#som_tecla_tic').play();
}
function Tom() {
    document.querySelector('#som_tecla_tom').play();
}
function CR7() {
    document.querySelector('#som_tecla_cr7').play();
}
function Pal() {
    document.querySelector('#som_tecla_pal').play();
}
document.querySelector('.tecla_pal').onclick = Pal;
document.querySelector('.tecla_cr7').onclick = CR7;
document.querySelector('.tecla_pom').onclick = Pom;
document.querySelector('.tecla_clap').onclick = Clap;
document.querySelector('.tecla_tim').onclick = Tim;
document.querySelector('.tecla_puff').onclick = Puff;
document.querySelector('.tecla_splash').onclick = Splash;
document.querySelector('.tecla_toim').onclick = Toim;
document.querySelector('.tecla_psh').onclick = Psh;
document.querySelector('.tecla_tic').onclick = Tic;
document.querySelector('.tecla_tom').onclick = Tom;*/

function tocaSom(seletorAudio) {
  const elemento = document.querySelector(seletorAudio);
  console.log(elemento);

  if (!elemento || !elemento.play) {
    alert("Botão clicado, configurado errado!");
    return;
  }

  elemento.play();
}

/*
document.querySelector('.tecla_pom').onclick = () => tocaSom('#som_tecla_pm');
document.querySelector('.tecla_clap').onclick = () => tocaSom('#som_tecla_clap');
document.querySelector('.tecla_tim').onclick = () => tocaSom('#som_tecla_tim');
document.querySelector('.tecla_puff').onclick = () => tocaSom('#som_tecla_puff');
document.querySelector('.tecla_splash').onclick = () => tocaSom('#som_tecla_splash');
document.querySelector('.tecla_toim').onclick = () => tocaSom('#som_tecla_toim');
document.querySelector('.tecla_psh').onclick = () => tocaSom('#som_tecla_psh');
document.querySelector('.tecla_tic').onclick = () => tocaSom('#som_tecla_tic');
document.querySelector('.tecla_tom').onclick = () => tocaSom('#som_tecla_tom');
document.querySelector('.tecla_cr7').onclick = () => tocaSom('#som_tecla_cr7');
document.querySelector('.tecla_pal').onclick = () => tocaSom('#som_tecla_pal');
document.querySelector('.tecla_mal').onclick = () => tocaSom('#som_tecla_mal');
*/

// Aqui foi uma tentativa de usar o for para percorrer a lista, assim separando eles e usando eles na função, mas não deu tempo de finalizar

/*const ListaDeTeclas = document.querySelectorAll('.tecla');

for (let i = 0; i < ListaDeTeclas.length; i++) {
  var nome =  ListaDeTeclas.item.name;
  console.log(nome)
   var ListaString = ListaDeTeclas[i].classList.toString();
    const listaSeparada = ListaString.split("tecla_")
   console.log(listaSeparada)
var instrumento = listaSeparada[1].toString();
console.log(instrumento)
   l() =>{tocaSom(`#som_tecla_${instrumento}`)}
}
*/
const ListaDeTeclas = document.querySelectorAll(".tecla");

let contador = 0;

while (contador < ListaDeTeclas.length) {
  const tecla = ListaDeTeclas[contador];

  const instrumento = tecla.classList[1];
  const idAudio = `#som_${instrumento}`;

  tecla.onclick = () => {
    tocaSom(idAudio);
  };
  contador = contador + 1;
}
