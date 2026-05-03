document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const ctaBtn = document.getElementById("cta-button");

  // 1. Navbar Shadow on Scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
    } else {
      nav.style.boxShadow = "none";
    }
  });

  // 2. Button Animation
  ctaBtn.addEventListener("click", () => {
    ctaBtn.innerText = "Connecting...";
    ctaBtn.style.opacity = "0.7";

    setTimeout(() => {
      alert("Welcome to the future of workflow!");
      ctaBtn.innerText = "Get Started Free";
      ctaBtn.style.opacity = "1";
    }, 1000);
  });
});
