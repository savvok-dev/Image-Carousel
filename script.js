const image = document.getElementsByTagName("img")[0];
const backwardButton = document.getElementsByClassName("backward-button")[0];
const forwardButton = document.getElementsByClassName("forward-button")[0];
const dots = document.getElementsByClassName("dot");

const images = [
  { url: "./assets/lam0.jpg", alt: "Lam0" },
  { url: "./assets/lam1.jpg", alt: "Lam1" },
  { url: "./assets/lam2.jpg", alt: "Lam2" },
  { url: "./assets/lam3.jpg", alt: "Lam3" },
  { url: "./assets/lam4.jpg", alt: "Lam4" },
  { url: "./assets/lam5.jpg", alt: "Lam5" },
  { url: "./assets/lam6.jpg", alt: "Lam6" },
  { url: "./assets/lam7.jpg", alt: "Lam7" },
];

const setImage = (index) => {
  const targetImage = images[index];
  image.src = targetImage.url;
  image.alt = targetImage.alt;
  dots[index].classList.add("active");
};

let lastImageIndex = 0;

setImage(lastImageIndex);

backwardButton.addEventListener("click", () => {
  dots[lastImageIndex].classList.remove("active");
  if (lastImageIndex <= 0) {
    lastImageIndex = images.length - 1;
  } else {
    lastImageIndex--;
  }
  setImage(lastImageIndex);
});

forwardButton.addEventListener("click", () => {
  dots[lastImageIndex].classList.remove("active");
  if (lastImageIndex >= images.length - 1) {
    lastImageIndex = 0;
  } else {
    lastImageIndex++;
  }
  setImage(lastImageIndex);
});
