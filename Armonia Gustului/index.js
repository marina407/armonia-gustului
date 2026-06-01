let lastScrollTop = 0; 
const header = document.getElementById("header");

window.addEventListener("scroll", function() {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

 if (currentScroll > lastScrollTop) {
        header.style.top = "-60px"; // Ascunde bara de meniui
    } else {
        header.style.top = "0"; // Afișează bara de meniu
    }
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; 
});





//meniu hamburger
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger-menu");
  const nav = document.querySelector("nav");
  const dropdowns = document.querySelectorAll(".dropdown");

  // Toggle pentru meniul hamburger
  hamburger.addEventListener("click", function () {
      nav.classList.toggle("active");
  });

  // Toggle pentru submeniuri pe mobil
  dropdowns.forEach(dropdown => {
      const link = dropdown.querySelector("a");
      const submenu = dropdown.querySelector(".dropdown-content");

      link.addEventListener("click", function (event) {
          event.preventDefault();
          dropdown.classList.toggle("active");
      });
  });
});



//carusel de imagini
document.addEventListener("DOMContentLoaded", function () {
    const carousel = document.querySelector(".carousel");
    const images = document.querySelectorAll(".carousel img");
    const indicators = document.querySelectorAll(".indicator");
    const leftButton = document.querySelector(".carousel-button.left");
    const rightButton = document.querySelector(".carousel-button.right");
  
    let currentIndex = 0;
  
    // Funcție pentru a actualiza poziția caruselului
    function updateCarousel() {
      const offset = currentIndex * -(images[0].clientWidth + 20); // Calculăm offset-ul (include gap-ul)
      carousel.style.transform = `translateX(${offset}px)`;
  
      // Actualizăm indicatorii
      indicators.forEach((indicator, index) => {
        indicator.classList.toggle("active", index === currentIndex);
      });
    }
  
    // Eveniment pentru butonul de navigare spre stânga
    leftButton.addEventListener("click", () => {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 3;
        updateCarousel();
      });
      
  
    // Eveniment pentru butonul de navigare spre dreapta
    rightButton.addEventListener("click", () => {
      currentIndex = (currentIndex < images.length - 3) ? currentIndex + 1 : 0;
      updateCarousel();
    });
  
    // Evenimente pentru indicatori
    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => {
        currentIndex = index;
        updateCarousel();
      });
    });
  
    // Inițializăm caruselul
    updateCarousel();
  });
  