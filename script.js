const phoneNumber = "6281299412405";
const brandName = "Teman Skripsy";

document.querySelectorAll("[data-package]").forEach((link) => {
  const packageName = link.dataset.package;
  const price = link.dataset.price;
  const message = `Halo ${brandName}, aku mau pesan paket ${packageName} (${price}). Bisa konsultasi dulu?`;

  link.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
