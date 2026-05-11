const track = document.querySelector('.carousel-track');
const images = document.querySelectorAll('.carousel img');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

// Se o carrossel NÃO existir na página, o código para aqui
if (track && images.length > 0 && prevButton && nextButton) {

  let index = 0;

  function updateCarousel() {
    const width = images[0].clientWidth;
    track.style.transform = `translateX(${-index * width}px)`;
  }

  nextButton.addEventListener('click', () => {
    index++;
    if (index >= images.length) {
      index = 0;
    }
    updateCarousel();
  });

  prevButton.addEventListener('click', () => {
    index--;
    if (index < 0) {
      index = images.length - 1;
    }
    updateCarousel();
  });

  // Ajusta quando redimensionar a tela
  window.addEventListener('resize', updateCarousel);

  // Garante posição correta ao carregar
  updateCarousel();
}




