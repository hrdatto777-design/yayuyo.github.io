const modal = document.getElementById("banner-modal");
const modalImg = document.getElementById("banner-modal-img");

const modalNo = document.getElementById("banner-modal-no");
const modalTitle = document.getElementById("banner-modal-title");

const modalApp = document.getElementById("banner-modal-app");
const modalTarget = document.getElementById("banner-modal-target");
const modalDesc = document.getElementById("banner-modal-desc");
const modalDays = document.getElementById("banner-modal-days");

const buttons = document.querySelectorAll(".banner-detail-btn");
const closeBtn = document.querySelector(".banner-modal-close");

// 開く
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.classList.remove("closing");
    modal.classList.add("active");

    modalImg.src = btn.dataset.img;
    modalNo.textContent = btn.dataset.no;
    modalTitle.textContent = btn.dataset.title;

    modalApp.textContent = btn.dataset.app;
    modalTarget.textContent = btn.dataset.target;
    modalDesc.textContent = btn.dataset.desc;
    modalDays.textContent = btn.dataset.days;
  });
});

// 閉じる関数
function closeModal() {
  modal.classList.add("closing");

  setTimeout(() => {
    modal.classList.remove("active");
    modal.classList.remove("closing");
  }, 300);
}

// ×ボタン
closeBtn.addEventListener("click", closeModal);

// 背景クリック
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});