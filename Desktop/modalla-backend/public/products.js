// ✅ Ürünleri backend'den çek
async function loadProducts() {
  try {
    const res = await fetch("/api/products"); // otomatik localhost veya railway base alır
    const data = await res.json();

    // 🧠 Backend'deki field isimleriyle eşleşen versiyon
    const products = data.map((p) => ({
      id: p._id,
      title: p.title || "İsimsiz Ürün",
      price: Number(p.price) || 0,
      imageUrl: p.imageUrl || "https://via.placeholder.com/300",
      category: p.category || "Genel",
    }));

    const container = document.getElementById("featured-products");
    if (!container) return;

    container.innerHTML = products
      .filter((p) => p.title && p.imageUrl) // bozuk verileri filtrele
      .map(
        (p) => `
        <div class="modern-product-card">
          <a href="detay.html?id=${p.id}">
            <div class="modern-product-image">
              <img src="${p.imageUrl}" alt="${p.title}" />
            </div>
          </a>
          <div class="modern-product-info">
            <div class="modern-product-brand">Modalla</div>
            <h3 class="modern-product-title">${p.title}</h3>
            <div class="modern-product-price">
              <span class="modern-current-price">${p.price.toFixed(2)} TL</span>
            </div>
            <button class="modern-add-cart" data-id="${p.id}">Sepete Ekle</button>
          </div>
        </div>`
      )
      .join("");

  } catch (err) {
    console.error("Ürünleri yüklerken hata:", err);
  }
}

// 🏁 Sayfa açıldığında yükle
window.onload = loadProducts;
