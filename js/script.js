const btnMenu = document.querySelector(".btn-mobile");
const nav = document.querySelector("nav");
const overlay = nav.querySelector(".overlay");
const temAtivo = btnMenu.classList.contains("ativo");
const header = document.querySelector("header");
const paginador = document.querySelectorAll(".paginando span");
const cards = document.querySelectorAll(".card-comentario");
const carrosselPaginador = document.querySelector(".principal-cards");

function ativarMobile() {
  btnMenu.classList.toggle("ativo");
  const temAtivo = btnMenu.classList.contains("ativo");

  if (temAtivo) {
    nav.classList.add("ativo");
  } else {
    nav.classList.remove("ativo");
  }
}

function remover(event) {
  if (event.target === this) {
    ativarMobile();
  }
}

function scrollPage() {
  if (window.pageYOffset > 70) {
    header.classList.add("ativo");
  } else {
    header.classList.remove("ativo");
  }
}

function paginando(event) {
  let circulo = event.target;
  const call = event.target.classList[0];

  paginador.forEach((item) => {
    item.classList.remove("ativo");
  });

  circulo.classList.add("ativo");
  carrossel(call);
}

function carrossel(index) {
  let i = index;
  let telaDesktop = window.innerWidth < 480;
  if (telaDesktop) {
    carrosselPaginador.style.transform = "translateX(175px)";
    switch (i) {
      case "circulo-01":
        carrosselPaginador.style.transform = "translateX(526px)";
        break;
      case "circulo-02":
        carrosselPaginador.style.transform = "translateX(175px)";

        break;
      case "circulo-03":
        carrosselPaginador.style.transform = "translateX(-175px)";
        break;

      case "circulo-04":
        carrosselPaginador.style.transform = "translateX(-526px)";

        break;
      default:
    }
  } else {
    carrosselPaginador.style.transform = "translateX(290px)";
    switch (i) {
      case "circulo-01":
        carrosselPaginador.style.transform = "translateX(874px)";
        break;
      case "circulo-02":
        carrosselPaginador.style.transform = "translateX(290px)";

        break;
      case "circulo-03":
        carrosselPaginador.style.transform = "translateX(-290px)";
        break;

      case "circulo-04":
        carrosselPaginador.style.transform = "translateX(-874px)";

        break;
      default:
    }
  }
}

paginador.forEach((item) => {
  item.addEventListener("click", paginando);
});

function telaLargura(event) {
  let telaDesktop = event.target.window.innerWidth > 768;

  if (telaDesktop && btnMenu.classList.contains("ativo")) {
    ativarMobile();
  }
}

btnMenu.addEventListener("click", ativarMobile);
overlay.addEventListener("click", remover);
document.addEventListener("scroll", scrollPage);
window.addEventListener("resize", telaLargura);
window.addEventListener("resize", carrossel);
