 document.addEventListener("DOMContentLoaded", () => {
  const expandButtons = document.querySelectorAll(".expand-btn");

  expandButtons.forEach(button => {
    const targetId = button.getAttribute("data-target");
    const target = document.getElementById(targetId);

    // Safety check
    if (!target) return;

     
    target.style.display = "none";
    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";

      if (expanded) {
        // Hide
        target.style.display = "none";
        button.textContent = "Read More";
        button.setAttribute("aria-expanded", "false");
      } else {
        // Show
        target.style.display = "block";
        button.textContent = "Show Less";
        button.setAttribute("aria-expanded", "true");
      }
    });
  });
});

 
const themeButtons = document.querySelectorAll(
  "#themeToggle, #themeToggleTop, #themeToggleMid, #themeToggleBottom"
);

themeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
});


