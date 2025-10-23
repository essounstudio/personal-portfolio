const navbarToggle = document.querySelector(".navbar-toggle");
const navbarMenu = document.querySelector(".navbar-menu");

navbarToggle.addEventListener("click", () => {
  navbarToggle.classList.toggle("active");
  navbarMenu.classList.toggle("active");
});

const animatedElements = document.querySelectorAll(
  ".fade-in, .slide-in-left, .slide-in-right, .zoom-in"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

animatedElements.forEach((el) => observer.observe(el));

// Initialize EmailJS
(function () {
  emailjs.init("UJhrD-ZjkhbwWOtNK");
})();

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs
    .sendForm("service_bvf8w4b", "template_fg19rij", this)
    .then(() => {
      status.textContent = "✅ Message sent successfully!";
      form.reset();
    })
    .catch((error) => {
      console.error(error);
      status.textContent = "❌ Oops! Something went wrong.";
    });
});
