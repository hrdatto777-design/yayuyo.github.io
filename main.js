const topBtn = document.querySelector('.back-to-top');

if (topBtn) {
  topBtn.addEventListener('click', (e) => {
    e.preventDefault();

    let position = window.scrollY;

    const scroll = () => {
      position *= 0.85;

      if (position > 1) {
        window.scrollTo(0, position);
        requestAnimationFrame(scroll);
      } else {
        window.scrollTo(0, 0);
      }
    };

    scroll();
  });
}