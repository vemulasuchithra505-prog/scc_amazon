const products = [
  
  { name: "Samsung Smartphone", price: 15999, category: "electronics", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400" },
  { name: "HP Laptop", price: 45999, category: "electronics", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" },
  { name: "Wireless Headphones", price: 1499, category: "electronics", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
  { name: "Smart Watch", price: 2499, category: "fashion", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
  { name: "Bluetooth Speaker", price: 1999, category: "electronics", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400" },
  { name: "Gaming Mouse", price: 999, category: "electronics", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400" },
  { name: "Mechanical Keyboard", price: 2999, category: "electronics", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400" },
  { name: "4K Smart TV", price: 32999, category: "home", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400" }
];

let cartCount = 0;
let cartTotal = 0;
const container = document.getElementById("products");

function showProducts(list) {
  container.innerHTML = "";
  list.forEach(function(item) {
    container.innerHTML += `
      <div class="product-card">
      <img src="${item.image}" alt="${item.name}>
        
        <h3>${item.name}</h3>
        <p class="price">₹${item.price.toLocaleString("en-IN")}</p>
        <button onclick="addToCart(${item.price})">Add to Cart</button>
      </div>`;
  });
}

function addToCart(price){
  cartCount++;
  cartTotal += price;
  document.getElementById("cartCount").innerText = cartCount;
  alert("Added to Cart! Total items: " + cartCount + " | Total: rs" + cartTotal.toLocaleString("en-IN"));
}

document.getElementById("searchInput").addEventListener("input", function() {
  const text = this.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(text));
  showProducts(filtered);
});

showProducts(products);
