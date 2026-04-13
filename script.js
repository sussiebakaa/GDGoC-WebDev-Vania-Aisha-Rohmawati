const btn = document.getElementById("btn-register");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");

btn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passInput.value.trim();

  if (!name || !email || !password) {
    alert("Semua field harus diisi!");
    return;
  }

  const participants = JSON.parse(localStorage.getItem("participants")) || [];
  participants.push({ name, email, password });
  localStorage.setItem("participants", JSON.stringify(participants));
  nameInput.value = "";
  emailInput.value = "";
  passInput.value = "";

  // document.getElementById("registration-form").reset();

  alert("Registrasi berhasil!");
  // window.location.href = "userDataBase.html";
});
