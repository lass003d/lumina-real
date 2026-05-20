"use strict";


const container = document.querySelector(".anmelder-container");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");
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

"use strict";



buttons.forEach(button => {

  button.addEventListener("click", () => {

    // Fjern active fra alle knapper
    buttons.forEach(btn => {
      btn.classList.remove("active");
    });

    // Fjern active fra alt content
    contents.forEach(content => {
      content.classList.remove("active");
    });

    // Gør den klikkede knap aktiv
    button.classList.add("active");

    // Find korrekt content
    const tabID = button.dataset.tab;

    document
      .getElementById(tabID)
      .classList.add("active");

  });

});