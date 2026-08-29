let cart = JSON.parse(localStorage.getItem("morsettoCart") || "[]");

document.addEventListener("DOMContentLoaded", () => {
  updateCart();
  const hash = window.location.hash.replace("#","");
  if(hash){
    const tab = document.querySelector(`[data-target="${hash}"]`);
    if(tab) showCategory(hash, tab);
  }
});

function toggleNav(){
  const nav = document.getElementById("navLinks");
  if(nav) nav.classList.toggle("open");
}

function showCategory(id, button){
  document.querySelectorAll(".menu-category").forEach(s => s.classList.remove("activo"));
  document.querySelectorAll(".category-tab").forEach(b => b.classList.remove("activo"));
  const section = document.getElementById(id);
  if(section) section.classList.add("activo");
  if(button) button.classList.add("activo");
  history.replaceState(null,"",`#${id}`);
  window.scrollTo({top: document.querySelector(".category-tabs").offsetTop - 80, behavior:"smooth"});
}

function addToCart(name, price){
  cart.push({name, price});
  localStorage.setItem("morsettoCart", JSON.stringify(cart));
  updateCart();
  showToast(`${name} fue añadido al carrito`);
}

function removeFromCart(index){
  cart.splice(index,1);
  localStorage.setItem("morsettoCart", JSON.stringify(cart));
  updateCart();
}

function updateCart(){
  const count = document.getElementById("cartCount");
  const items = document.getElementById("cartItems");
  const total = document.getElementById("cartTotal");

  if(count) count.textContent = cart.length;

  if(items){
    if(cart.length === 0){
      items.innerHTML = '<p class="empty">Tu carrito está vacío.</p>';
    }else{
      items.innerHTML = cart.map((item,i)=>`
        <div class="cart-row">
          <div><b>${item.name}</b><small>$${item.price.toFixed(2)}</small></div>
          <button class="remove" onclick="removeFromCart(${i})">×</button>
        </div>`).join("");
    }
  }

  if(total){
    total.textContent = "$" + cart.reduce((sum,item)=>sum + item.price,0).toFixed(2);
  }
}

function toggleCart(){
  const drawer = document.getElementById("cartDrawer");
  if(drawer) drawer.classList.toggle("open");
}

function showToast(text){
  const toast = document.getElementById("toast");
  if(!toast) return;
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),1800);
}

function socialAlert(network){
  event.preventDefault();
  showToast(`Próximamente: ${network} de Morsetto`);
}
