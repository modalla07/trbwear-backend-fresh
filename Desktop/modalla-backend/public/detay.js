// 🚀 API bağlantısı
const API_BASE = "https://trbwear-server-production.up.railway.app/api/products";

// 🔍 URL'den ürün ID'sini al
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// 🧠 Ürün detayını yükle
async function loadProductDetails() {
  try {
    if (!productId) {
      showError("Ürün ID'si bulunamadı!");
      return;
    }

    const res = await fetch(`${API_BASE}/${productId}`);
    if (!res.ok) throw new Error("Sunucudan ürün alınamadı.");

    const product = await res.json();

    if (!product || !product.name) {
      showError("Ürün bulunamadı!");
      return;
    }

    // 🖼️ Görsel
    const image = product.image || product.images?.[0] || "https://via.placeholder.com/400";
    document.getElementById("product-image").src = image;

    // 🏷️ Bilgiler
    document.getElementById("product-name").textContent = product.name || "Ürün Adı";
    document.getElementById("product-brand").textContent = product.brand || "TRB Wear";
    document.getElementById("product-price").textContent =
      product.price ? `${Number(product.price).toFixed(2)} TL` : "Fiyat belirtilmemiş";
    document.getElementById("product-desc").textContent =
      product.description || "Bu ürün hakkında açıklama bulunmamaktadır.";

  } catch (err) {
    console.error("❌ Ürün yüklenemedi:", err);
    showError("Ürün yüklenirken hata oluştu!");
  }
}

// ⚠️ Hata mesajı
function showError(msg) {
  const container = document.querySelector(".product-detail") || document.body;
  container.innerHTML = `
    <div style="padding:20px;text-align:center">
      <h2 style="color:red">${msg}</h2>
      <p>Lütfen daha sonra tekrar deneyin.</p>
    </div>`;
}

// 🛍️ Sepete ekle
document.addEventListener("click", (e) => {
  if (e.target.id === "add-to-cart") {
    const name = document.getElementById("product-name").textContent;
    const price = document.getElementById("product-price").textContent;
    const image = document.getElementById("product-image").src;
    const brand = document.getElementById("product-brand").textContent;

    const product = { id: productId, name, price, image, brand };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${name} sepete eklendi 🛍️`);
  }
});

async function createOrder() {
  const userId = localStorage.getItem('userId') || 'guest'; // giriş sistemi yoksa "guest"
  const cart = JSON.parse(localStorage.getItem('cart')) || []; // sepetteki ürünler
  const address = document.getElementById('address').value || "Adres girilmedi";

  if (cart.length === 0) {
    alert("Sepet boş!");
    return;
  }

  const totalAmount = cart.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  const orderData = {
    userId,
    products: cart.map(p => ({
      name: p.name,
      price: p.price,
      quantity: p.quantity
    })),
    totalAmount,
    address
  };

  try {
    const res = await fetch('http://localhost:3000/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });

    const data = await res.json();
    alert(data.message || "Sipariş oluşturuldu!");
    localStorage.removeItem('cart');
    window.location.href = 'siparis-basarili.html'; // başarı sayfası
  } catch (err) {
    console.error('Sipariş hatası:', err);
    alert("Bir hata oluştu, lütfen tekrar deneyin!");
  }
}


window.addEventListener("DOMContentLoaded", loadProductDetails);
