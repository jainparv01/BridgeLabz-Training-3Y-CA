// Assignment 5: Image Gallery with Modal Preview
// Required HTML: #imageGallery containing six img elements, and #imageModal
// containing an img#modalImage. The modal should cover the page when displayed.

document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("imageGallery");
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");

  if (!gallery || !modal || !modalImage) {
    console.error("Required elements: #imageGallery, #imageModal, #modalImage");
    return;
  }

  function closeModal() {
    modal.hidden = true;
    modalImage.removeAttribute("src");
    modalImage.removeAttribute("alt");
  }

  gallery.addEventListener("click", (event) => {
    const image = event.target.closest("img");
    if (!image || !gallery.contains(image)) return;

    modalImage.src = image.dataset.large || image.src;
    modalImage.alt = image.alt || "Gallery image preview";
    modal.hidden = false;
  });

  // Clicking the overlay closes the modal.
  modal.addEventListener("click", closeModal);

  // Clicking the image/container inside the modal must not close it.
  modalImage.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  modal.querySelector(".modal-content")?.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
});
