function loadYotpoInIframe(containerElementId, iframeSrc, height) {
  // 1. Create the iframe element, set its src to the provided iframeSrc, and set other attributes
  const iframe = document.createElement("iframe");
  iframe.title = "Yotpo Reviews";
  iframe.src = iframeSrc;
  iframe.style.width = "100%";
  iframe.style.border = "none";
  iframe.style.height = height;
  // Append iframe to the desired container in your main document
  const container = document.getElementById(containerElementId);
  if (!container) return;
  container.appendChild(iframe);
}

// Example Usage: Call function after the DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  loadYotpoInIframe(
    "iframe-container-star-ratings",
    "star-ratings-widget.html",
    "100px",
  );
  loadYotpoInIframe(
    "iframe-container-reviews",
    "reviews-widget.html",
    "1200px",
  );
});
