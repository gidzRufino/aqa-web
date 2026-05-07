if (typeof window !== "undefined") {

    function showSlide(id) {
      const slides = document.querySelectorAll(".slide");
  
      slides.forEach((s) => s.classList.remove("active"));
  
      const target = document.getElementById(id);
  
      if (target) target.classList.add("active");
    }
  
    window.addEventListener("DOMContentLoaded", () => {
      showSlide("slide-1");
    });
  
    window.nextSlide = () => {
      const current = document.querySelector(".slide.active");
      if (!current) return;
  
      const next = current.nextElementSibling;
  
      if (next && next.classList.contains("slide")) {
        current.classList.remove("active");
        next.classList.add("active");
      }
    };
  
    window.prevSlide = () => {
      const current = document.querySelector(".slide.active");
      if (!current) return;
  
      const prev = current.previousElementSibling;
  
      if (prev && prev.classList.contains("slide")) {
        current.classList.remove("active");
        prev.classList.add("active");
      }
    };
  
  }