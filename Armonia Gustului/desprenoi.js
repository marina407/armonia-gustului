//bara meniu

let lastScrollTop = 0; // Păstrăm poziția anterioară a derulării
const header = document.getElementById("header");

window.addEventListener("scroll", function() {
    let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    // Dacă utilizatorul derulează în jos
    if (currentScroll > lastScrollTop) {
        // Derulare în jos - ascunde header-ul
        header.style.top = "-60px"; // Ascunde bara de meniu, ajustează valoarea în funcție de înălțimea barei
    } else {
        // Derulare în sus - afișează header-ul
        header.style.top = "0"; // Afișează bara de meniu
    }
    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Evită erori la scroll-ul în sus
});



//search
function toggleSearch() {
    const searchContainer = document.querySelector('.search-container');
    searchContainer.classList.toggle('active'); // Activează/dezactivează clasa pentru afișare câmpului
    const inputField = document.getElementById('search-input');
    
    if (searchContainer.classList.contains('active')) {
        inputField.focus(); // Concentrează cursorul pe câmpul de căutare
    }
}
