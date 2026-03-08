/* SCROLL TO CONTACT */

function scrollContact() {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth",
  });
}

/* WHATSAPP BUTTON */

function whatsapp() {
  window.open("https://wa.me/919999999999", "_blank");
}

/* MOBILE MENU */

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("active");
}

/* CLOSE MENU AFTER CLICK */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("active");
  });
});

/* LIVE COUNTERS */

const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const increment = target / 100;

    if (current < target) {
      counter.innerText = Math.ceil(current + increment);

      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});
