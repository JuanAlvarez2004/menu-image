const items = document.querySelectorAll('.item-list');

items.forEach((item) => {
  const image = item.querySelector('.item-list-image');

  // Función para obtener el desplazamiento responsivo
  const getResponsiveOffset = () => {
    const screenWidth = window.innerWidth;
    if (screenWidth <= 320) return -40;
    if (screenWidth <= 480) return -50;
    if (screenWidth <= 768) return -60;
    return -80;
  };

  item.addEventListener('mouseenter', () => {
    const yOffset = getResponsiveOffset();
    gsap.to(image, { y: yOffset, alpha: 1, duration: 0.5, ease: "power2.out" });
  });

  item.addEventListener('mouseleave', () => {
    gsap.to(image, { y: 0, alpha: 0, duration: 0.5, ease: "power2.out" });
  });
});

// Actualizar la animación cuando se redimensiona la ventana
window.addEventListener('resize', () => {
  const images = document.querySelectorAll('.item-list-image');
  images.forEach(image => {
    // Reset de la posición para recalcular
    if (image.style.transform && image.style.opacity === '1') {
      const yOffset = getResponsiveOffset();
      gsap.set(image, { y: yOffset });
    }
  });
});