// Assignment 7: Detect Mouse Path and Coordinates Logger
// Required HTML: div#trackingBox (400x400), output#mouseCoordinates.
// Double-click positions are marked with red dots.

document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("trackingBox");
  const coordinates = document.getElementById("mouseCoordinates");

  if (!box || !coordinates) {
    console.error("Required elements: #trackingBox and #mouseCoordinates");
    return;
  }

  box.style.position = "relative";
  box.style.width = box.style.width || "400px";
  box.style.height = box.style.height || "400px";

  box.addEventListener("mousemove", (event) => {
    const rect = box.getBoundingClientRect();
    const x = Math.round(event.clientX - rect.left);
    const y = Math.round(event.clientY - rect.top);
    coordinates.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY} | Inside box: X: ${x}, Y: ${y}`;
  });

  box.addEventListener("mouseleave", () => {
    coordinates.textContent = "Move the mouse inside the box.";
  });

  box.addEventListener("dblclick", (event) => {
    const rect = box.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "mouse-dot";
    dot.setAttribute("aria-label", "Click position");
    Object.assign(dot.style, {
      position: "absolute",
      width: "10px",
      height: "10px",
      borderRadius: "50%",
      backgroundColor: "red",
      left: `${event.clientX - rect.left - 5}px`,
      top: `${event.clientY - rect.top - 5}px`,
      pointerEvents: "none"
    });
    box.appendChild(dot);
  });
});
