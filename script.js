// عدّل أسماء المنتجات وأسعارها وصورها الرمزية من هذه القائمة.
const WHATSAPP_NUMBER = "213673898183";
const products = [
  {id:1,name:"غطاء هاتف أنيق",category:"cases",label:"أغطية الهواتف",price:1200,icon:"📱"},
  {id:2,name:"غطاء حماية شفاف",category:"cases",label:"أغطية الهواتف",price:900,icon:"🛡️"},
  {id:3,name:"شاحن سريع",category:"chargers",label:"شواحن وكابلات",price:2500,icon:"🔌"},
  {id:4,name:"كابل USB-C",category:"chargers",label:"شواحن وكابلات",price:700,icon:"〰️"},
  {id:5,name:"سماعات لاسلكية",category:"audio",label:"سماعات",price:3200,icon:"🎧"},
  {id:6,name:"سماعات أذن",category:"audio",label:"سماعات",price:1500,icon:"🎵"},
  {id:7,name:"واقي شاشة",category:"protection",label:"حماية الشاشة",price:500,icon:"✨"},
  {id:8,name:"حماية كاميرا",category:"protection",label:"حماية الشاشة",price:600,icon:"📷"}
];
let cart = [];
const money = n => new Intl.NumberFormat("fr-DZ").format(n) + " دج";
const grid = document.getElementById("product-grid");
function renderProducts(category="all"){
  const shown = products.filter(p => category==="all" || p.category===category);
  grid.innerHTML = shown.map(p=>`<article class="product-card">
    <div class="product-art" aria-hidden="true">${p.icon}</div>
    <div class="product-info"><small>${p.label}</small><h3>${p.name}</h3>
      <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">أضف للسلة +</button></div>
    </div></article>`).join("");
}
document.getElementById("filters").addEventListener("click",e=>{
  const b=e.target.closest("[data-category]"); if(!b)return;
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  b.classList.add("active"); renderProducts(b.dataset.category);
});
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;addToCart(Number(b.dataset.add));});
function addToCart(id){const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});renderCart();openCart();}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cart-count").textContent=count;
  const target=document.getElementById("cart-items");
  if(!cart.length)target.innerHTML='<p class="empty">سلتك فارغة حالياً.</p>';
  else target.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div><b>${p.name}</b><small>${money(p.price)} × ${x.qty}</small></div><div class="qty"><button data-minus="${p.id}">−</button><span>${x.qty}</span><button data-plus="${p.id}">+</button></div></div>`}).join("");
  document.getElementById("cart-total").textContent=money(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));
}
document.getElementById("cart-items").addEventListener("click",e=>{
  const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]");
  if(plus){cart.find(x=>x.id===Number(plus.dataset.plus)).qty++;}
  if(minus){const item=cart.find(x=>x.id===Number(minus.dataset.minus));item.qty--;if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);}
  renderCart();
});
const drawer=document.getElementById("cart-drawer"),overlay=document.getElementById("overlay");
function openCart(){drawer.classList.add("open");overlay.classList.add("show");}
function closeCart(){drawer.classList.remove("open");overlay.classList.remove("show");}
document.getElementById("cart-open").onclick=openCart;
document.getElementById("cart-close").onclick=closeCart;
overlay.onclick=closeCart;
document.getElementById("checkout").onclick=()=>{
  if(!cart.length){alert("أضف منتجاً إلى السلة أولاً.");return;}
  const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `• ${p.name} — ${x.qty} × ${money(p.price)}`;});
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  const msg=`السلام عليكم، أريد طلب المنتجات التالية من CHAMI SHOP:\n\n${lines.join("\n")}\n\nالمجموع: ${money(total)}\n\nالاسم:\nالعنوان والبلدية:\n`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
};
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();