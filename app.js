"use strict";


const container = document.querySelector(".anmelder-container");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
// Funktion til at håndtere scroll-knapperne

rightBtn.addEventListener("click", () => {

  container.scrollBy({
    left: 320,
    behavior: "smooth"
  });
  
  });

  leftBtn.addEventListener("click", () => {

  container.scrollBy({
    left: -320,
    behavior: "smooth"
  });

});