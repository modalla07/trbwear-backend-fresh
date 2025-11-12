// 🔐 Giriş kontrolü
if (!localStorage.getItem('modallaAdmin')) {
  window.location.href = 'admin-login.html';
}

// 🌍 Backend URL (otomatik)
const BASE_URL = window.location.origin.includes('railway')
  ? window.location.origin
  : 'http://localhost:3000';

// 🔔 Bildirim sistemi
function toast(msg, color = '#ff6600') {
  const t = document.getElementById('toast');
  t.style.background = color;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// 🧹 Çıkış
function logout() {
  localStorage.removeItem('modallaAdmin');
  window.location.href = 'admin-login.html';
}

// 🔄 Sekme geçişleri
const tabs = document.querySelectorAll('.tabs button');
const sections = document.querySelectorAll('.tab');
tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'products') loadProducts();
    if (btn.dataset.tab === 'orders') loadOrders();
    if (btn.dataset.tab === 'users') loadUsers();
  });
});

// 🌸 API helper
async function api(path, options = {}) {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    let err = 'API hatası';
    try { const data = await res.json(); err = data.error || JSON.stringify(data); } catch {}
    throw new Error(err);
  }
  return res.json();
}

// 🛍️ ÜRÜNLER
const productForm = document.getElementById('productForm');
const productMsg = document.getElementById('productMsg');
const productsTable = document.getElementById('productsTable');
const productsTbody = productsTable.querySelector('tbody');
const productsLoading = document.getElementById('productsLoading');
const productsError = document.getElementById('productsError');

productForm.addEventListener('submit', async e => {
  e.preventDefault();
  productMsg.textContent = 'Kaydediliyor...';
  const fd = new FormData(productForm);
  const body = Object.fromEntries(fd.entries());
  body.price = Number(body.price);
  body.stock = Number(body.stock || 0);

  try {
    await api('/products', { method: 'POST', body: JSON.stringify(body) });
    productMsg.textContent = '✔️ Ürün eklendi!';
    productForm.reset();
    loadProducts();
  } catch (err) {
    productMsg.textContent = 'Hata: ' + err.message;
  }
});

async function loadProducts() {
  productsTable.classList.add('hidden');
  productsLoading.classList.remove('hidden');
  productsError.classList.add('hidden');

  try {
    const list = await api('/products');
    productsTbody.innerHTML = list.length
      ? list.map(p => `
        <tr>
          <td>${p.title}</td>
          <td>${p.price.toFixed(2)} ₺</td>
          <td>${p.stock}</td>
          <td>${p.isActive ? 'Aktif' : 'Pasif'}</td>
          <td>
            <button onclick="toggleProduct('${p._id}', ${p.isActive})">Durum</button>
            <button style="background:#d9534f" onclick="deleteProduct('${p._id}')">Sil</button>
          </td>
        </tr>`).join('')
      : '<tr><td colspan="5" style="text-align:center;">Kayıt yok</td></tr>';

    productsTable.classList.remove('hidden');
  } catch (err) {
    productsError.textContent = 'Yüklenemedi: ' + err.message;
    productsError.classList.remove('hidden');
  } finally {
    productsLoading.classList.add('hidden');
  }
}

async function toggleProduct(id, active) {
  try {
    await api(`/products/${id}`, { method: 'PUT', body: JSON.stringify({ isActive: !active }) });
    toast('Durum değiştirildi');
    loadProducts();
  } catch (err) { toast(err.message, '#d9534f'); }
}

async function deleteProduct(id) {
  if (!confirm('Silinsin mi?')) return;
  try {
    await api(`/products/${id}`, { method: 'DELETE' });
    toast('Ürün silindi');
    loadProducts();
  } catch (err) { toast(err.message, '#d9534f'); }
}

// 📦 SİPARİŞLER
const ordersTbody = document.querySelector('#ordersTable tbody');
const ordersLoading = document.getElementById('ordersLoading');
const ordersError = document.getElementById('ordersError');

async function loadOrders() {
  ordersTable.classList.add('hidden');
  ordersLoading.classList.remove('hidden');
  ordersError.classList.add('hidden');

  try {
    const list = await api('/orders');
    ordersTbody.innerHTML = list.length
      ? list.map(o => `
        <tr>
          <td>${o._id}</td>
          <td>${o.userId || '-'}</td>
          <td>${o.total} ₺</td>
          <td>${o.status}</td>
          <td>${new Date(o.createdAt).toLocaleString('tr-TR')}</td>
        </tr>`).join('')
      : '<tr><td colspan="5" style="text-align:center;">Sipariş yok</td></tr>';
    ordersTable.classList.remove('hidden');
  } catch (err) {
    ordersError.textContent = 'Sipariş yüklenemedi: ' + err.message;
    ordersError.classList.remove('hidden');
  } finally {
    ordersLoading.classList.add('hidden');
  }
}

// 👥 KULLANICILAR
const usersTbody = document.querySelector('#usersTable tbody');
const usersLoading = document.getElementById('usersLoading');
const usersError = document.getElementById('usersError');

async function loadUsers() {
  usersTable.classList.add('hidden');
  usersLoading.classList.remove('hidden');
  usersError.classList.add('hidden');

  try {
    const list = await api('/users');
    usersTbody.innerHTML = list.length
      ? list.map(u => `
        <tr>
          <td>${u.name}</td>
          <td>${u.email}</td>
          <td>${u.role}</td>
          <td>${new Date(u.createdAt).toLocaleString('tr-TR')}</td>
        </tr>`).join('')
      : '<tr><td colspan="4" style="text-align:center;">Kayıt yok</td></tr>';
    usersTable.classList.remove('hidden');
  } catch (err) {
    usersError.textContent = 'Kullanıcı yüklenemedi: ' + err.message;
    usersError.classList.remove('hidden');
  } finally {
    usersLoading.classList.add('hidden');
  }
}

// 🏁 Başlangıç
loadProducts();
