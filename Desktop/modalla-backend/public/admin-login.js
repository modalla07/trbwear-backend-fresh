// 🔑 Basit localStorage tabanlı giriş
const ADMIN_KEY = "supersecret123";

function login() {
  const pass = document.getElementById("password").value;
  const errorText = document.getElementById("error");

  if (pass === ADMIN_KEY) {
    localStorage.setItem("modallaAdmin", "true");
    window.location.href = "admin.html";
  } else {
    errorText.style.display = "block";
    setTimeout(() => (errorText.style.display = "none"), 2000);
  }
}

// Eğer giriş yapılmışsa direkt admin sayfasına yönlendir
if (localStorage.getItem("modallaAdmin")) {
  window.location.href = "admin.html";
}
