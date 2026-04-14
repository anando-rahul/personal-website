import { animate, stagger, splitText } from 'animejs';

const { chars } = splitText('h1', { words: false, chars: true });

animate(chars, {
  y: [
    { to: '-2.75rem', ease: 'outExpo', duration: 600 },
    { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
  ],
  rotate: {
    from: '-1turn',
    delay: 0
  },
  delay: stagger(50),
  ease: 'inOutCirc',
  loopDelay: 1000,
  loop: true
});

animate(".card",
  {
    opacity: [0, 1],
    y: [50, 0],
    scale: [0.9, 1]
  },
  {
    duration: 0.8,
    delay: stagger(0.2),
    ease: "out(3)"
  }
);

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add(
      "fixed",
      "top-4",
      "left-1/2",
      "-translate-x-1/2",
      "z-50"
    );
  } else {
    navbar.classList.remove(
      "fixed",
      "top-4",
      "left-1/2",
      "-translate-x-1/2",
      "z-50"
    );
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");

        navLinks.forEach(link => {
          link.classList.remove("bg-[#F57920]", "rounded-[48px]", "font-bold");

          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("bg-[#F57920]", "rounded-[48px]", "font-bold");
          }
        });
      }
    });
  }, {
    threshold: 0.6
  });

  sections.forEach(section => {
    observer.observe(section);
  });
});