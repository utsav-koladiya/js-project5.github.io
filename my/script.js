
function switchBox(id) {
  document.querySelectorAll(".container").forEach(c => c.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}


document.getElementById("togglePassword").addEventListener("click", function () {
  const pass = document.getElementById("signupPass");
  const type = pass.type === "password" ? "text" : "password";
  pass.type = type;
  this.classList.toggle("fa-eye");
  this.classList.toggle("fa-eye-slash");
});


document.getElementById("togglePasswordLogin").addEventListener("click", function () {
  const pass = document.getElementById("loginPass");
  const type = pass.type === "password" ? "text" : "password";
  pass.type = type;
  this.classList.toggle("fa-eye");
  this.classList.toggle("fa-eye-slash");
});


function signup() {
  let user = document.getElementById("signupUser").value.trim();
  let pass = document.getElementById("signupPass").value.trim();
  if (!user || !pass) return alert(" Please enter both fields");
  localStorage.setItem("adminUsername", user);
  localStorage.setItem("adminPassword", pass);
  alert("Signup successful!");
  switchBox("loginBox");
}


function login() {
  let user = document.getElementById("loginUser").value.trim();
  let pass = document.getElementById("loginPass").value.trim();
  let savedUser = localStorage.getItem("adminUsername");
  let savedPass = localStorage.getItem("adminPassword");
  if (user === savedUser && pass === savedPass) {
    alert("✅ Login successful!");
    switchBox("mainBox");
  } else {
    alert("❌ Invalid username or password!");
  }
}


function showAddProduct()
 {
     switchBox("formBox");
    
    }
function showProducts() {
  switchBox("showBox");
  const list = document.getElementById("productList");
  list.innerHTML = "";
  let products = JSON.parse(localStorage.getItem("products") || "[]");
  if (products.length === 0) {
    list.innerHTML = "<p>No products found.</p>";
    return;
  }
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p class="price">₹${p.price}</p>
      <p>${p.desc}</p>
      <button onclick="selectProduct('${p.name}', ${p.price})">Select</button>
    `;
    list.appendChild(card);
  });
}
function saveProduct() {
  const name = document.getElementById("productName").value.trim();
  const price = document.getElementById("productPrice").value.trim();
  const image = document.getElementById("productImage").value.trim();
  const desc = document.getElementById("productDesc").value.trim();
  if (!name || !price || !image || !desc) return alert(" Fill all fields");
  let products = JSON.parse(localStorage.getItem("products") || "[]");
  products.push({ name, price, image, desc });
  localStorage.setItem("products", JSON.stringify(products));
  alert(" Product saved!");
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productImage").value = "";
  document.getElementById("productDesc").value = "";
}


let selectedProduct = null, unitPrice = 0, quantity = 0, total = 0;
function selectProduct(name, price) {
  selectedProduct = name; unitPrice = price; quantity = 1;
  total = unitPrice * quantity;
  updateCart();
}
function increase() { 
    if (selectedProduct)
     { 
        quantity++; total = unitPrice*quantity; updateCart();
     } }
function decrease() {
     if (selectedProduct && quantity>1) 
    { 
        quantity--; total=unitPrice*quantity; updateCart();
     } }
function resetCart()
 { selectedProduct=null; unitPrice=0; quantity=0; total=0; updateCart(); }
function updateCart() 
{
  document.getElementById("selectedProduct").innerText = `Selected: ${selectedProduct||'None'}`;
  document.getElementById("unitPrice").innerText = `Unit Price: ₹${unitPrice}`;
  document.getElementById("quantityDisplay").innerText = `Quantity: ${quantity}`;
  document.getElementById("totalPrice").innerText = `Total Price: ₹${total}`;
}
updateCart();
