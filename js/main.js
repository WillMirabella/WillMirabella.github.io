// Nav: solid background after scrolling, mobile menu toggle, active-section highlight. Reveal-on-scroll.
document.documentElement.classList.add("js");

const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("solid", window.scrollY > 40 || nav.dataset.solid === "1");
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuBtn = document.querySelector(".menu-btn");
if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("ul a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

// Highlight the nav/TOC link whose section is in view.
const links = [...document.querySelectorAll('.nav ul a[href^="#"], .toc a')];
const byId = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
const spy = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const link = byId.get(e.target.id);
    if (!link) continue;
    link.parentElement.parentElement.querySelectorAll("a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");
  }
}, { rootMargin: "-45% 0px -50% 0px" });
byId.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

const reveal = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach(el => reveal.observe(el));
