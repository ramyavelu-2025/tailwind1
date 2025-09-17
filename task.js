document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("gallery");
  const modal = document.getElementById("modal");
  const modalImage = document.getElementById("modalImage");
  const closeModal = document.getElementById("closeModal");

  // Create gallery images
  for (let i = 1; i <= 8; i++) {
    const img = document.createElement("img");
    img.src = `https://picsum.photos/seed/${i}/400/300`;
    img.alt = `Gallery Image ${i}`;
    img.className = "rounded-lg shadow-md cursor-pointer hover:scale-105 transition-transform duration-300";
    
    // Open modal on click
    img.addEventListener("click", () => {
      modalImage.src = `https://picsum.photos/seed/${i}/800/600`;
      modal.classList.remove("hidden");
    });

    gallery.appendChild(img);
  }

  // Close modal
  closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
    modalImage.src = "";
  });

  // Close modal on click outside image
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.add("hidden");
      modalImage.src = "";
    }
  });
});
