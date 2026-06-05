// ===== PRICING — fill these in when ready =====
const PRICING = {
  sharing2:    7000,
  sharing4:    7000,
  dormitory:   7000
};

// Apply pricing to cards
document.querySelectorAll(".price-val").forEach((el, i) => {
  const vals = [PRICING.sharing2, PRICING.sharing4, PRICING.dormitory];
  if (vals[i]) {
    el.textContent = vals[i].toLocaleString("en-IN");
  } else {
    el.textContent = "—";
    el.closest(".price").innerHTML += ' <small style="font-size:0.7rem;color:#888;font-weight:400;">(call for price)</small>';
  }
});

// ===== GALLERY LIGHTBOX =====
document.querySelectorAll(".g-item img").forEach(img => {
  img.addEventListener("click", () => {
    const overlay = document.createElement("div");
    overlay.className = "lightbox-overlay";
    const big = document.createElement("img");
    big.src = img.src;
    big.alt = img.alt;
    big.style.filter = img.style.filter;
    overlay.appendChild(big);
    overlay.addEventListener("click", () => overlay.remove());
    document.addEventListener("keydown", e => { if (e.key === "Escape") overlay.remove(); }, { once: true });
    document.body.appendChild(overlay);
  });
});

// ===== STICKY NAV — active section highlight =====
const sections = ["rooms", "amenities", "gallery", "location", "contact"];
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove("active"));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add("active");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach(id => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});
