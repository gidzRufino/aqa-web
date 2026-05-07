let currentModule = "dashboard";

window.setModule = (module) => {
  currentModule = module;

  document.querySelectorAll("section").forEach((s) => {
    s.style.opacity = "0.3";
  });

  const active = document.getElementById(module);
  if (active) {
    active.style.opacity = "1";
    active.scrollIntoView({ behavior: "smooth" });
  }
};