export function initMotion() {
    const revealElements = document.querySelectorAll(
      ".glass-card, .feature-card, .metric-box, .process-card, .testimonial-card"
    );
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      {
        threshold: 0.15,
      }
    );
  
    revealElements.forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }