const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesbtn = document.querySelector(".yes-btn");
const nobtn = document.querySelector(".no-btn");

yesbtn.addEventListener("click", () => {
  question.innerHTML = "Aaaaaa , I like you too";
  gif.src = "pic1.gif";
});
nobtn.addEventListener("mouseover", () => {
  const noBtnrect = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - noBtnrect.width;
  const maxY = window.innerHeight - noBtnrect.height;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});
