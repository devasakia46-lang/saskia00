/* ================= KONFIGURASI TOKO ================= */
const STORE_NAME = "Butterpuff";
const WA_NUMBER = "6281398201135"; 

const products = [
  {
    id: 1,
    name: "Fruit Danish Pastry",
    price: 18000,
    description: "Pastry renyah berlapis dengan isian krim vanila lembut dan topping buah segar.",
    image: "images/roti1.jpg"
  },
  {
    id: 2,
    name: "Almond Croissant",
    price: 22000,
    description: "Croissant mentega dengan isian krim almon manis, taburan irisan almon panggang, dan gula halus.",
    image: "images/roti2.jpg"
  },
  {
    id: 3,
    name: "Bomboloni",
    price: 16000,
    description: "Donat empuk khas Italia berbalur gula halus dengan isian krim lumer yang melimpah.",
    image: "images/roti3.jpg"
  },
  {
    id: 4,
    name: "Classic Brioche Loaf",
    price: 38000,
    description: "Roti tawar Prancis premium dengan tekstur serat super lembut, kaya rasa mentega, dan sedikit manis.",
    image: "images/roti4.jpg"
  },
  {
    id: 5,
    name: "Soft Chocolate Chip Cookies",
    price: 15000,
    description: "Kue panggang bertekstur lembut (chewy) di dalam, renyah di luar, dengan lelehan potongan cokelat.",
    image: "images/roti5.jpg"
  },
  {
    id: 6,
    name: "Korean Garlic Cheese Bread",
    price: 24000,
    description: "Roti bun gurih berisi cream cheese lembut yang disiram saus mentega bawang putih harum.",
    image: "images/roti6.jpg"
  }
];

let cart = [];

/* ================= FORMAT RUPIAH ================= */
function formatRupiah(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

/* ================= RENDER PRODUK ================= */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = products.map((item) => `
    <article class="product-card">
      <img
        src="${item.image}"
        alt="${item.name}"
        class="product-image"
        onerror="this.style.backgroundColor='var(--accent-color)';"
      >
      <div class="product-body">
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.description}</p>
        <div class="product-footer">
          <span class="product-price">${formatRupiah(item.price)}</span>
          <button type="button" class="btn btn-primary" onclick="addToCart(${item.id})">
            Tambah
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

/* ================= KERANJANG BELANJA ================= */
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.name} ditambahkan ke keranjang.`);
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }

  updateCartUI();
}

function clearCart() {
  cart = [];
  updateCartUI();
  showToast("Keranjang dikosongkan.");
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const itemsEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = String(totalQty);
  if (totalEl) totalEl.textContent = formatRupiah(totalPrice);

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">Keranjang masih kosong.</p>`;
    return;
  }

  itemsEl.innerHTML = cart.map((item) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div class="product-desc">${formatRupiah(item.price * item.qty)}</div>
      </div>
      <div class="cart-qty">
        <button type="button" onclick="changeQty(${item.id}, -1)" aria-label="Kurangi jumlah">-</button>
        <span>${item.qty}</span>
        <button type="button" onclick="changeQty(${item.id}, 1)" aria-label="Tambah jumlah">+</button>
      </div>
    </div>
  `).join("");
}

function toggleCart() {
  const panel = document.getElementById("cartPanel");
  const overlay = document.getElementById("cartOverlay");
  if (!panel || !overlay) return;

  panel.classList.toggle("open");
  overlay.classList.toggle("open");
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong.");
    return;
  }

  const lines = cart.map(
    (item, idx) => `${idx + 1}. ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})`
  );
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const message = [
    `Halo ${STORE_NAME}, saya mau pesan:`,
    ...lines,
    `Total: ${formatRupiah(total)}`
  ].join("\n");

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ================= FORM CATATAN ABOUT ================= */
function sendAboutNote(event) {
  event.preventDefault();

  const topicEl = document.getElementById("aboutTopic");
  const msgEl = document.getElementById("aboutMsg");

  const topic = topicEl ? topicEl.value : "Catatan";
  const note = msgEl ? msgEl.value.trim() : "";

  if (!note) {
    showToast("Tulis catatan singkat dulu ya.");
    return;
  }

  const text = `Halo ${STORE_NAME}, saya punya catatan (${topic}):\n${note}`;
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ================= AUDIO LATAR BELAKANG ================= */
const bgAudio = document.getElementById("bgAudio");
const audioToggleBtn = document.getElementById("audioToggleBtn");

if (bgAudio) {
  bgAudio.volume = 0.35;
}

function updateAudioButton(isPlaying) {
  if (!audioToggleBtn) return;
  audioToggleBtn.textContent = isPlaying ? "Music: On" : "Music: Off";
  audioToggleBtn.setAttribute("aria-pressed", String(isPlaying));
  audioToggleBtn.classList.toggle("is-playing", isPlaying);
}

function toggleBgAudio() {
  if (!bgAudio) return;

  if (bgAudio.paused) {
    bgAudio.play()
      .then(() => {
        updateAudioButton(true);
        showToast("Musik latar dinyalakan.");
      })
      .catch(() => {
        showToast("File audio belum bisa diputar. Cek audio/bakery.mp3.");
      });
  } else {
    bgAudio.pause();
    updateAudioButton(false);
    showToast("Musik latar dijeda.");
  }
}

/* ================= NAVIGASI & LINK WA ================= */
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  if (nav) nav.classList.toggle("open");
}

function setupWhatsAppLinks() {
  const defaultMsg = encodeURIComponent(`Halo ${STORE_NAME}, saya ingin bertanya tentang menu roti.`);
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${defaultMsg}`;

  const contactBtn = document.getElementById("contactWaBtn");
  const footerLink = document.getElementById("footerWaLink");

  if (contactBtn) contactBtn.href = waUrl;
  if (footerLink) footerLink.href = waUrl;
}

/* ================= TOAST ================= */
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

/* ================= INISIALISASI ================= */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  setupWhatsAppLinks();

  document.querySelectorAll("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("navLinks");
      if (nav) nav.classList.remove("open");
    });
  });
});