const carousel = document.querySelector('#carousel');
const slides = document.querySelector('#slides');

// Clonando a div que tem nas imagens
const slidesClone = slides.cloneNode(true);

// Adicionar o clone no final do carousel 
carousel.appendChild(slidesClone);