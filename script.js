const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.15 });

reveals.forEach((section) => observer.observe(section));

document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    alert("Payment screen preview: subscription selected.");
  });
});
