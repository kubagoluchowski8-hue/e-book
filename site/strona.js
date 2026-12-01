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
const validPrice = Number.isFinite(sprzedaz.cenaPLN) && sprzedaz.cenaPLN >= 0.01;

if (validPrice) {
  document.getElementById("cena").textContent = new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN",
  }).format(sprzedaz.cenaPLN);
}
if (sprzedaz.daneSprzedawcy.trim()) {
  document.getElementById("sprzedawca").textContent = sprzedaz.daneSprzedawcy;
}
if (validEmail) {
  setLink("kontakt", "mailto:" + sprzedaz.email, sprzedaz.email);
}
for (const [id, url, label] of legal) {
  if (url) setLink(id, url, label);
}

const offerButton = document.getElementById("checkout");
const purchaseNote = document.getElementById("informacja-zakup");
const delivery = sprzedaz.dostawa.trim();
if (checkout && validPrice && delivery && sprzedaz.daneSprzedawcy.trim() && validEmail && legal.every(([, url]) => url)) {
  offerButton.href = checkout;
  purchaseNote.textContent = delivery;
  document.getElementById("dostawa").textContent = delivery;
} else {
  offerButton.addEventListener("click", () => purchaseNote.focus({ preventScroll: true }));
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
