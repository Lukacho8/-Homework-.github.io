let rgbTxt = document.querySelector("#rgbTxt");
let button = document.querySelector(".button");
let boxes = document.querySelectorAll(".box");
let levels = document.querySelectorAll(".level");

function randomNumber(num) {
  return Math.floor(Math.random() * num);
}

function randomRGB() {
  let r = randomNumber(256);
  let g = randomNumber(256);
  let b = randomNumber(256);
  return `rgb(${r}, ${g}, ${b})`;
}

let correctColor = "";
let count = 3;

function newRound() {
  boxes.forEach((box, i) => {
    if (i < count) {
      box.style.backgroundColor = randomRGB();
    } else {
      box.style.backgroundColor = "white";
    }
  });

  let index = randomNumber(count);
  correctColor = boxes[index].style.backgroundColor;
  rgbTxt.textContent = correctColor;
}

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.style.backgroundColor === "white") {
      return;
    }
    if (correctColor === box.style.backgroundColor) {
      Swal.fire({
        title: "სწორია",
        icon: "success",
        text: "შენ გამოიცანი სწორად",
      });
      newRound();
    } else {
      Swal.fire({
        title: "არასწორია",
        icon: "error",
        text: "შენ ვერ გამოიცანი",
      });
      newRound();
    }
  });
});

button.addEventListener("click", newRound);

levels.forEach((level) => {
  level.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    level.classList.add("active");
    count = Number(level.value);
    newRound();
  });
});

newRound();
