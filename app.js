"use strict";


const container = document.querySelector(".anmelder-container");
const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");
const image = document.getElementById("product-image");
const cartButton = document.getElementById("cart-button");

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



function changeColor(color) {

    const hero = document.querySelector(".hero1");
    const colorLabel = document.getElementById("color");

    if (color === "rose") {
        hero.style.backgroundImage = "url('img/rose.png')";
        if (colorLabel) colorLabel.textContent = "Farve: Dusty Rose";
    }

    if (color === "green") {
        hero.style.backgroundImage = "url('img/olive.png')";
        if (colorLabel) colorLabel.textContent = "Farve: Olive";
    }

    if (color === "black") {
        hero.style.backgroundImage = "url('img/sort.png')";
        if (colorLabel) colorLabel.textContent = "Farve: Sort";
    }
}



cartButton.addEventListener("click", function () {
    alert("Varen er lagt i kurven");
});