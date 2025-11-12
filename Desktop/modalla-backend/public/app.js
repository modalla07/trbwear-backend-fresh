const tabs = document.querySelectorAll('.tabs button');
const sections = document.querySelectorAll('.tab');


tabs.forEach(btn => btn.addEventListener('click', () => {
tabs.forEach(b => b.classList.remove('active'));
sections.forEach(s => s.classList.remove('active'));
btn.classList.add('active');
document.getElementById(btn.dataset.tab).classList.add('active');
if (btn.dataset.tab === 'products') loadProducts();
if (btn.dataset.tab === 'orders') loadOrders();
if (btn.dataset.tab === 'users') loadUsers();
}));


// Helpers
async function api(path, options={}) {
const res = await fetch(`/api${path}`, {
headers: { 'Content-Type': 'application/json' },
...options,
});
if (!res.ok) {
let err = 'API error';
try { const d = await res.json(); err = d.error || JSON.stringify(d); } catch {}
throw new Error(err);
}
return res.json();
}


// ORDERS
const ordersLoading = document.getElementById('ordersLoading');
const ordersTable = document.getElementById('ordersTable');
const ordersTbody = ordersTable.querySelector('tbody');
const ordersError = document.getElementById('ordersError');


async function loadOrders() {
ordersError.classList.add('hidden');
ordersTable.classList.add('hidden');
ordersLoading.classList.remove('hidden');
try {
const list = await api('/orders');
ordersTbody.innerHTML = '';
if (!list.length) {
ordersTbody.innerHTML = '<tr><td colspan="5">Kayıt yok</td></tr>';
} else {
list.forEach(o => {
const tr = document.createElement('tr');
tr.innerHTML = `
<td>${o._id}</td>
<td>${o.userId}</td>
<td>${o.total?.toFixed ? o.total.toFixed(2) : o.total} ₺</td>
<td>${o.status}</td>
<td>${new Date(o.createdAt).toLocaleString('tr-TR')}</td>`;
ordersTbody.appendChild(tr);
});
}
ordersTable.classList.remove('hidden');
} catch (err) {
ordersError.textContent = 'Siparişler yüklenemedi: ' + err.message;
ordersError.classList.remove('hidden');
} finally {
ordersLoading.classList.add('hidden');
}
}


// USERS
const usersLoading = document.getElementById('usersLoading');
const usersTable = document.getElementById('usersTable');
const usersTbody = usersTable.querySelector('tbody');
const usersError = document.getElementById('usersError');


async function loadUsers() {
usersError.classList.add('hidden');
usersTable.classList.add('hidden');
usersLoading.classList.remove('hidden');
try {
const list = await api('/users');
usersTbody.innerHTML = '';
if (!list.length) {
usersTbody.innerHTML = '<tr><td colspan="4">Kayıt yok</td></tr>';
} else {
list.forEach(u => {
const tr = document.createElement('tr');
tr.innerHTML = `
<td>${u.name}</td>
<td>${u.email}</td>
<td>${u.role}</td>
<td>${new Date(u.createdAt).toLocaleString('tr-TR')}</td>`;
usersTbody.appendChild(tr);
});
}
usersTable.classList.remove('hidden');
} catch (err) {
usersError.textContent = 'Kullanıcılar yüklenemedi: ' + err.message;
usersError.classList.remove('hidden');
} finally {
usersLoading.classList.add('hidden');
}
}


// initial
loadProducts();