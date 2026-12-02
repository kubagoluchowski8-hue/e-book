import { sprzedaz } from "./sprzedaz.js";

function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function setLink(id, url, label) {
  const link = document.createElement("a");
  link.href = url;
  link.textContent = label;
  document.getElementById(id).replaceChildren(link);
}

const checkout = httpsUrl(sprzedaz.linkKoszyka);
const legal = [
  ["regulamin", httpsUrl(sprzedaz.regulamin), "Regulamin sklepu"],
  ["prywatnosc", httpsUrl(sprzedaz.politykaPrywatnosci), "Polityka prywatności"],
  ["konsument", httpsUrl(sprzedaz.prawaKonsumenta), "Prawa konsumenta"],
];
const validEmail = /^[^\s@:?#]+@[^\s@:?#]+\.[^\s@:?#]+$/.test(sprzedaz.email);
if (sprzedaz.daneSprzedawcy.trim()) {
  document.getElementById("sprzedawca").textContent = sprzedaz.daneSprzedawcy;
}
if (validEmail) {
  setLink("kontakt", "mailto:" + sprzedaz.email, sprzedaz.email);
}
for (const [id, url, label] of legal) {
  if (url) setLink(id, url, label);
}

if (checkout) {
  for (const link of document.querySelectorAll("[data-buy]")) {
    link.href = checkout;
  }
}

const preview = document.getElementById("podglad-strony");
const previewImage = document.getElementById("obraz-strony");
const previewTitle = document.getElementById("nazwa-strony");
for (const link of document.querySelectorAll("[data-preview]")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !preview.showModal) return;
    event.preventDefault();
    const title = link.querySelector("strong").textContent;
    previewTitle.textContent = title;
    previewImage.alt = title + " — oryginalna strona e-booka";
    previewImage.src = link.href;
    preview.showModal();
    preview.scrollTop = 0;
  });
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach((section) => observer.observe(section));
}
