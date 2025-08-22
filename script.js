const products = [
  { id: 1, name: "iPhone 14", price: 75000, img: "https://images.unsplash.com/photo-1679483578912-b79d1d7afcd6?w=300" },
  { id: 2, name: "Samsung Galaxy", price: 65000, img: "https://images.unsplash.com/photo-1617042375876-a13e36732a0f?w=300" },
  { id: 3, name: "Wireless Headphones", price: 2999, img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300" },
  { id: 4, name: "Gaming Laptop", price: 85000, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300" },
  { id: 5, name: "Smartwatch", price: 4999, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
  { id: 6, name: "Sneakers", price: 2200, img: "https://images.unsplash.com/photo-1528701800489-20be3cbe2c4d?w=300" },
  { id: 7, name: "Backpack", price: 1500, img: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=300" },
  { id: 8, name: "Wrist Watch", price: 3200, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
  { id: 9, name: "Books Collection", price: 899, img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300" },
  { id: 10, name: "Office Chair", price: 7500, img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300" },
  { id: 11, name: "LED TV", price: 40000, img: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b03?w=300" },
  { id: 12, name: "Coffee Mug", price: 499, img: "https://images.unsplash.com/photo-1527169402691-a7fcb0f3fc9e?w=300" },
  { id: 13, name: "Bluetooth Speaker", price: 1999, img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300" },
  { id: 14, name: "DSLR Camera", price: 55000, img: "https://images.unsplash.com/photo-1519183071298-a2962be96c83?w=300" },
  { id: 15, name: "Perfume", price: 1299, img: "https://images.unsplash.com/photo-1611930022073-b7a4ba5b4e54?w=300" },
  { id: 16, name: "Sunglasses", price: 799, img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300" },
  { id: 17, name: "Handbag", price: 2100, img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300" },
  { id: 18, name: "Table Lamp", price: 1200, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=300" },
  { id: 19, name: "Water Bottle", price: 350, img: "https://images.unsplash.com/photo-1583337130417-b3c05bf4d3d9?w=300" },
  { id: 20, name: "Air Conditioner", price: 35000, img: "https://images.unsplash.com/photo-1624695857500-194f2a20b38f?w=300" },
  { id: 21, name: "Refrigerator", price: 45000, img: "https://images.unsplash.com/photo-1629425733765-5c1e9c41a361?w=300" },
  { id: 22, name: "Microwave Oven", price: 9000, img: "https://images.unsplash.com/photo-1586201375754-1426df6d734f?w=300" },
  { id: 23, name: "Football", price: 600, img: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf?w=300" },
  { id: 24, name: "Guitar", price: 5500, img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300" },
  { id: 25, name: "Yoga Mat", price: 700, img: "https://images.unsplash.com/photo-1583454110559-21e3f4e9a53b?w=300" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function showPage(page) {
  document.querySelectorAll("#pages section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(page).classList.remove("hidden");
  if (page === 'wishlist') renderWishlist();
  if (page === 'cart') renderCart();
  if (page === 'orders') renderOrders();
}

function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = products.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}"/>
      <h4>${p.name}</h4>
      <p>₹${p.price}</p>
      <div class="flex justify-center space-x-4">
        <button onclick="addToCart(${p.id})" class="btn-green">Add to Cart</button>
        <button onclick="addToWishlist(${p.id})" class="btn-pink">♡</button>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to Cart!");
}

function addToWishlist(id) {
  const item = products.find(p => p.id === id);
  wishlist.push(item);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  alert("Added to Wishlist!");
}

function renderWishlist() {
  const list = document.getElementById("wishlist-items");
  list.innerHTML = wishlist.map(p => `
    <div class="product-card">
      <img src="${p.img}" alt="${p.name}"/>
      <h4>${p.name}</h4>
      <button onclick="addToCart(${p.id})" class="btn-green">Move to Cart</button>
    </div>
  `).join("");
}

function renderCart() {
  const list = document.getElementById("cart-items");
  let total = 0;
  list.innerHTML = cart.map(p => {
    total += p.price;
    return `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}"/>
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
      </div>
    `;
  }).join("");
  document.getElementById("cart-total").innerText = `Total: ₹${total}`;
}

function renderOrders() {
  const list = document.getElementById("order-items");
  list.innerHTML = orders.length
    ? orders.map(o => `<div class="product-card">Order ID: ${o.id} - ${o.items.length} items</div>`).join("")
    : "<p>No orders yet</p>";
}

renderProducts();
