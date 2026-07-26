const header = document.querySelector(".header");
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-menu a");
const revealElements = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("main section[id]");
const cursorLight = document.querySelector(".cursor-light");
const currentYear = document.getElementById("currentYear");

function updateHeader() {
  if (window.scrollY > 30) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}

function toggleMenu() {
  const menuIsOpen = navMenu.classList.toggle("open");

  menuButton.classList.toggle("active", menuIsOpen);
  menuButton.setAttribute("aria-expanded", String(menuIsOpen));
  document.body.classList.toggle("menu-open", menuIsOpen);
}

function closeMenu() {
  navMenu.classList.remove("open");
  menuButton.classList.remove("active");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function updateActiveNavigation() {
  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute("href");

    link.classList.toggle(
      "active",
      target === `#${currentSectionId}`
    );
  });
}

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

menuButton.addEventListener("click", toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("scroll", () => {
  updateHeader();
  updateActiveNavigation();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 780) {
    closeMenu();
  }
});

document.addEventListener("mousemove", (event) => {
  if (!cursorLight) {
    return;
  }

  cursorLight.style.transform =
    `translate(${event.clientX - 210}px, ${event.clientY - 210}px)`;
});

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

updateHeader();
updateActiveNavigation();