export function initStoryScroll() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
  
          const id = entry.target.getAttribute("id");
  
          // update nav active state
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${id}`
            );
          });
  
          // storytelling reveal
          entry.target.classList.add("in-view");
        });
      },
      {
        threshold: 0.35,
      }
    );
  
    sections.forEach((section) => {
      section.classList.add("story-section");
      observer.observe(section);
    });
  }