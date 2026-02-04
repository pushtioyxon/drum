const buttons = document.querySelectorAll("button");
console.log(buttons);

const isPressed = (text) => {
  switch (text) {
    case "a":
      const tom2 = new Audio("./sounds/tom-2.mp3");
      console.log(tom2);
      tom2.play();

      console.log("A button bosildi");
      break;
    case "w":
      const kick = new Audio("./sounds/kick-bass.mp3");
      console.log(kick);
      kick.play();
      console.log("w button bosildi");
      break;
    case "s":
      const snare = new Audio("./sounds/snare.mp3");
      console.log(snare);
      snare.play();
      console.log("s button bosildi");
      break;
    case "d":
      const tom4 = new Audio("./sounds/tom-4.mp3");
      console.log(tom4);
      tom4.play();
      console.log("j button bosildi");
      break;
    case "j":
      const tom1 = new Audio("./sounds/tom-1.mp3");
      console.log(tom1);
      tom1.play();
      console.log("j button bosildi");
      break;
    case "k":
      const crash = new Audio("./sounds/crash.mp3");
      console.log(crash);
      crash.play();
      console.log("k button bosildi");
      break;
    case "l":
      const tom3 = new Audio("./sounds/tom-3.mp3");
      console.log(tom3);
      tom3.play();
      console.log("l button bosildi");
      break;
    default:
      console.log(`nooma'lum ${text} button bbosildi`);
  }
};
buttons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const text = e.target.textContent;
    isPressed(text);
    const itemClass = e.target.textContent;
    const element = document.querySelector(`.${itemClass}`);
    console.log(element);

    if (element) {
      element.classList.add("pressed");
      setTimeout(() => {
        element.classList.remove("pressed");
      }, 400);
    }
  });
});
document.addEventListener("keyup", (e) => {
  const text = e.key;
  isPressed(text);
});
