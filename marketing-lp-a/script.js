// Handle sticky header on scroll
document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".header");
  const body = document.body;
  const scrollThreshold = 50; // Adjust this value to determine when the header should change

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add("scrolled");
      body.classList.add("header-scrolled");
    } else {
      header.classList.remove("scrolled");
      body.classList.remove("header-scrolled");
    }
  }

  // Add scroll event listener
  window.addEventListener("scroll", handleScroll);

  // Initial check in case page is loaded scrolled down
  handleScroll();
});
