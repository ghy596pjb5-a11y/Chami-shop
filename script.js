// إعدادات Supabase العامة — آمنة للاستخدام في واجهة المتجر مع تفعيل RLS.
const SUPABASE_URL = "https://tcwjxbnryuilqsmotuec.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ZkGbNd77o2c3XEkM46IQgw_dkhMfj2e";
const WHATSAPP_NUMBER = "213673898183";

let products = [];
let cart = [];
let activeCategory = "all";
const money = n => new Intl.NumberFormat("fr-DZ").format(Number(n) || 0) + " دج";
const grid = document.getElementById("product-grid");
const statusBox = document.getElementById("products-status");
const categoryLabels = {
  cases: "أغطية الهواتف", chargers: "شواحن وكابلات", audio: "سماعات",
  protection: "حماية الشاشة", accessories: "إكسسوارات", other: "منتجات متنوعة"
};
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));

async function loadProducts() {
  statusBox.textContent = "جارٍ تحميل المنتجات…";
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/products?select=id,name,description,price,image_url,category,stock,is_active&is_active=eq.true&order=created_at.desc`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` }
    });
    if (!response.ok) {
      const details = await response.text();
      throw new Error(`تعذّر جلب المنتجات (${response.status}). ${details}`);
    }
    products = await response.json();
    statusBox.textContent = products.length ? "" : "لا توجد منتجات حالياً. أضف منتجاتك إلى جدول products في Supabase لتظهر هنا.";
    renderProducts(activeCategory);
    renderCart();
  } catch (error) {
    console.error("Supabase products error:", error);
    statusBox.textContent = "تعذّر الاتصال بقاعدة البيانات. تحقق من إعدادات Supabase والاتصال بالإنترنت، ثم أعد تحميل الصفحة.";
    grid.innerHTML = "";
  }
}

function renderProducts(category = "all") {
  const shown = products.filter(p => category === "all" || p.category === category);
  if (!shown.length) {
    grid.innerHTML = products.length ? '<p class="empty products-empty">لا توجد منتجات في هذا التصنيف.</p>' : "";
    return;
  }
  grid.innerHTML = shown.map(p => {
    const label = categoryLabels[p.category] || "إكسسوارات الهواتف";
    const image = p.image_url ? `<img src="${escapeHTML(p.image_url)}" alt="${escapeHTML(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">` : "";
    return `<article class="product-card">
      <div class="product-art ${p.image_url ? "has-image" : ""}">${image}<span class="product-placeholder" ${p.image_url ? 'style="display:none"' : ""}>📱</span></div>
      <div class="product-info"><small>${escapeHTML(label)}</small><h3>${escapeHTML(p.name)}</h3>
        ${p.description ? `<p class="product-description">${escapeHTML(p.description)}</p>` : ""}
        <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${Number(p.id)}">أضف للسلة +</button></div>
      </div></article>`;
  }).join("");
}

document.getElementById("filters").addEventListener("click", e => {
  const button = e.target.closest("[data-category]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
  button.classList.add("active");
  activeCategory = button.dataset.category;
  renderProducts(activeCategory);
});

grid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

function addToCart(id) {
  const product = products.find(p => Number(p.id) === id);
  if (!product) return;
  const item = cart.find(x => x.id === id);
  if (item) item.qty++;
  else cart.push({ id, qty: 1 });
  renderCart();
  openCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = count;
  const target = document.getElementById("cart-items");
  if (!cart.length) target.innerHTML = '<p class="empty">سلتك فارغة حالياً.</p>';
  else target.innerHTML = cart.map(item => {
    const p = products.find(product => Number(product.id) === item.id);
    if (!p) return "";
    return `<div class="cart-row"><div><b>${escapeHTML(p.name)}</b><small>${money(p.price)} × ${item.qty}</small></div><div class="qty"><button data-minus="${item.id}">−</button><span>${item.qty}</span><button data-plus="${item.id}">+</button></div></div>`;
  }).join("");
  const total = cart.reduce((sum, item) => {
    const p = products.find(product => Number(product.id) === item.id);
    return sum + (p ? Number(p.price) * item.qty : 0);
  }, 0);
  document.getElementById("cart-total").textContent = money(total);
}

document.getElementById("cart-items").addEventListener("click", e => {
  const plus = e.target.closest("[data-plus]"), minus = e.target.closest("[data-minus]");
  if (plus) {
    const item = cart.find(x => x.id === Number(plus.dataset.plus));
    if (item) item.qty++;
  }
  if (minus) {
    const item = cart.find(x => x.id === Number(minus.dataset.minus));
    if (item) { item.qty--; if (item.qty <= 0) cart = cart.filter(x => x.id !== item.id); }
  }
  renderCart();
});

const drawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("overlay");
function openCart() { drawer.classList.add("open"); overlay.classList.add("show"); }
function closeCart() { drawer.classList.remove("open"); overlay.classList.remove("show"); }
document.getElementById("cart-open").onclick = openCart;
document.getElementById("cart-close").onclick = closeCart;
overlay.onclick = closeCart;

document.getElementById("checkout").onclick = () => {
  if (!cart.length) { alert("أضف منتجاً إلى السلة أولاً."); return; }
  const lines = cart.map(item => {
    const p = products.find(product => Number(product.id) === item.id);
    return p ? `• ${p.name} — ${item.qty} × ${money(p.price)}` : "";
  }).filter(Boolean);
  const total = cart.reduce((sum, item) => {
    const p = products.find(product => Number(product.id) === item.id);
    return sum + (p ? Number(p.price) * item.qty : 0);
  }, 0);
  const message = `السلام عليكم، أريد طلب المنتجات التالية من CHAMI SHOP:\n\n${lines.join("\n")}\n\nالمجموع: ${money(total)}\n\nالاسم:\nالعنوان والبلدية:\n`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
};

document.getElementById("year").textContent = new Date().getFullYear();
renderCart();
loadProducts();
