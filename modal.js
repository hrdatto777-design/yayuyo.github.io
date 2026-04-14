const images = document.querySelectorAll('.slides img');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let currentIndex = 0;

if (images.length && modal && modalImg && prev && next) {

  images.forEach((img, index) => {
    img.addEventListener('click', () => {
      modal.classList.add('show');
      modalImg.src = img.src;
      currentIndex = index;
    });
  });

  modal.addEventListener('click', () => {
    modal.classList.remove('show');
  });

  modalImg.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  next.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % images.length;
    modalImg.src = images[currentIndex].src;
  });

  prev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    modalImg.src = images[currentIndex].src;
  });
}