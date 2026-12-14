// Ganti dengan nomor WhatsApp admin format internasional tanpa tanda + atau 0 di depan
const WHATSAPP_NUMBER = "6281234567890";

const GAMES = [
  {
    id: "mlbb",
    name: "Mobile Legends",
    needsZone: true,
    hint: "Buka profil game untuk melihat User ID dan Zone ID di dalam tanda kurung.",
    items: [
      { label: "86 Diamonds", price: 22000 },
      { label: "172 Diamonds", price: 43000 },
      { label: "257 Diamonds", price: 64000 },
      { label: "Weekly Diamond Pass", price: 28000 }
    ]
  },
  {
    id: "ff",
    name: "Free Fire",
    needsZone: false,
    hint: "Salin Player ID dari halaman profil akun Free Fire kamu.",
    items: [
      { label: "70 Diamonds", price: 10000 },
      { label: "140 Diamonds", price: 20000 },
      { label: "355 Diamonds", price: 49000 },
      { label: "Membership Mingguan", price: 30000 }
    ]
  },
  {
    id: "roblox",
    name: "Roblox Voucher",
    needsZone: false,
    hint: "Masukkan username Roblox untuk pencatatan pesanan.",
    items: [
      { label: "Voucher Rp 50.000", price: 51000 },
      { label: "Voucher Rp 100.000", price: 101000 },
      { label: "Voucher Rp 200.000", price: 201000 }
    ]
  }
];

const PAYMENTS = ["QRIS", "DANA", "GoPay", "OVO", "Transfer Bank"];

let selectedGame = GAMES[0];
let selectedItem = selectedGame.items[0];
let selectedPayment = PAYMENTS[0];

const gameListEl = document.getElementById("game-list");
const itemListEl = document.getElementById("item-list");
const paymentListEl = document.getElementById("payment-list");
const zoneWrapperEl = document.getElementById("zone-wrapper");
const idHintEl = document.getElementById("id-hint");
const summaryDetailEl = document.getElementById("summary-detail");
const summaryPriceEl = document.getElementById("summary-price");
const userIdEl = document.getElementById("user-id");
const zoneIdEl = document.getElementById("zone-id");
const orderBtnEl = document.getElementById("order-btn");

function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function renderGames() {
  gameListEl.innerHTML = "";
  GAMES.forEach((game) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn" + (game.id === selectedGame.id ? " active" : "");
    btn.innerHTML = `<span class="option-title">${game.name}</span><span class="option-sub">${game.items.length} pilihan nominal</span>`;
    btn.addEventListener("click", () => {
      selectedGame = game;
      selectedItem = game.items[0];
      renderGames();
      renderItems();
      updateAccountFields();
      updateSummary();
    });
    gameListEl.appendChild(btn);
  });
}

function updateAccountFields() {
  zoneWrapperEl.classList.toggle("hidden", !selectedGame.needsZone);
  idHintEl.textContent = selectedGame.hint;
}

function renderItems() {
  itemListEl.innerHTML = "";
  selectedGame.items.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn" + (item.label === selectedItem.label ? " active" : "");
    btn.innerHTML = `<span class="option-title">${item.label}</span><span class="option-sub">${formatRupiah(item.price)}</span>`;
    btn.addEventListener("click", () => {
      selectedItem = item;
      renderItems();
      updateSummary();
    });
    itemListEl.appendChild(btn);
  });
}

function renderPayments() {
  paymentListEl.innerHTML = "";
  PAYMENTS.forEach((payment) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn" + (payment === selectedPayment ? " active" : "");
    btn.innerHTML = `<span class="option-title">${payment}</span>`;
    btn.addEventListener("click", () => {
      selectedPayment = payment;
      renderPayments();
      updateSummary();
    });
    paymentListEl.appendChild(btn);
  });
}

function updateSummary() {
  summaryDetailEl.textContent = `${selectedGame.name} • ${selectedItem.label} • ${selectedPayment}`;
  summaryPriceEl.textContent = formatRupiah(selectedItem.price);
}

orderBtnEl.addEventListener("click", () => {
  const userId = userIdEl.value.trim();
  const zoneId = zoneIdEl.value.trim();

  if (!userId || (selectedGame.needsZone && !zoneId)) {
    alert("Lengkapi data ID akun terlebih dahulu sebelum memesan.");
    return;
  }

  const accountText = selectedGame.needsZone ? `${userId} (${zoneId})` : userId;
  const message = [
    "Halo admin, saya mau top up:",
    `Game: ${selectedGame.name}`,
    `ID Akun: ${accountText}`,
    `Nominal: ${selectedItem.label}`,
    `Pembayaran: ${selectedPayment}`,
    `Total: ${formatRupiah(selectedItem.price)}`
  ].join("\n");

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener");
});

renderGames();
updateAccountFields();
renderItems();
renderPayments();
updateSummary();