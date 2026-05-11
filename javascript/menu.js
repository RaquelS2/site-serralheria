const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const fecharMenu = document.querySelector(".btn-fechar");
const links = document.querySelector(".lista a");

menuToggle.addEventListener("click", function() {
  menu.classList.toggle("active");
});

fecharMenu.addEventListener("click", function(){
  menu.classList.remove("active");
});

links.forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('active');
  });
});
