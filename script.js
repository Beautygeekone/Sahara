document.addEventListener("DOMContentLoaded", () => {
  const menuContainer = document.getElementById("menu-container");
  const navbar = document.getElementById("navbar");

 
  menuContainer.addEventListener("mouseenter", () => {
    navbar.classList.remove("hidden");
  });

  
  menuContainer.addEventListener("mouseleave", () => {
    navbar.classList.add("hidden");
  });
});

document.addEventListener('DOMContentLoaded', function() {
    const subtitleElement = document.querySelector('h2.subtitle');
    
    if (!subtitleElement) {
        console.warn('The h2 element with the class "subtitle" was not found.');
        return;
    }
});


document.addEventListener('DOMContentLoaded', () => {
    const carrusel = document.querySelector('.carrusel');
    const elementos = document.querySelectorAll('.carrusel .elemento');
    
    if (!carrusel || elementos.length === 0) {
        console.warn("Carrusel o elementos no encontrados. El auto-scroll no se iniciará.");
        return;
    }
    let currentIndex = 0;
    const scrollToNext = () => {
        currentIndex++;
        
        if (currentIndex >= elementos.length) {
            currentIndex = 0;
        }

        
        const elementoWidth = elementos[currentIndex].offsetWidth;  
        const elementoMargin = 40; 
        const scrollPosition = currentIndex * (elementoWidth + elementoMargin);
        carrusel.scrollTo({
            left: scrollPosition,
            behavior: 'smooth' 
        });
    };

    const interval = 2000; 
    setInterval(scrollToNext, interval);
});

