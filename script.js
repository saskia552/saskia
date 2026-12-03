const vehicles = [
  {id:1,name:"Honda Civic Turbo",type:"Mobil",price:525000000,year:"2023",detail:"1.5L Turbo · CVT · Bensin",tag:"POPULAR",image:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=850&q=85"},
  {id:2,name:"Toyota Corolla Cross",type:"Mobil",price:465000000,year:"2024",detail:"1.8L Hybrid · Automatic",tag:"FEATURED",image:"https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=850&q=85"},
  {id:3,name:"Mazda CX-5",type:"Mobil",price:585000000,year:"2023",detail:"2.5L · Automatic · SUV",tag:"",image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=850&q=85"},
  {id:4,name:"Yamaha XSR 155",type:"Motor",price:37500000,year:"2024",detail:"155 cc · Manual · Sport",tag:"BEST SELLER",image:"https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=850&q=85"},
  {id:5,name:"Honda Scoopy",type:"Motor",price:22500000,year:"2024",detail:"110 cc · Automatic · Matic",tag:"",image:"https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=850&q=85"},
  {id:6,name:"Kawasaki Ninja 250",type:"Motor",price:66800000,year:"2023",detail:"250 cc · Manual · Sport",tag:"",image:"https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=850&q=85"}
];

let cart=[];
const rupiah=value=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);

function renderProducts(filter="all"){
  const shown=filter==="all"?vehicles:vehicles.filter(v=>v.type===filter);
  document.getElementById("productGrid").innerHTML=shown.map(v=>`
    <article class="product-card">
      <div class="product-image"><img src="${v.image}" alt="${v.name}" loading="lazy">
      ${v.tag?`<span class="product-label">${v.tag}</span>`:""}</div>
      <div class="product-info"><h3>${v.name}</h3>
        <div class="product-meta"><span class="price">${rupiah(v.price)}</span>
        <button class="add-btn" onclick="addToCart(${v.id})">+ Pilih</button></div>
        <p class="specs">${v.type} · Tahun ${v.year}<br>${v.detail}</p>
      </div>
    </article>`).join("");
}
function addToCart(id){
  const v=vehicles.find(item=>item.id===id),found=cart.find(item=>item.id===id);
  if(found)found.qty++;else cart.push({...v,qty:1});
  renderCart();openCart();
}
function changeQty(id,amount){
  const item=cart.find(v=>v.id===id);if(!item)return;
  item.qty+=amount;if(item.qty<=0)cart=cart.filter(v=>v.id!==id);renderCart();
}
function removeItem(id){cart=cart.filter(v=>v.id!==id);renderCart();}
function renderCart(){
  const count=cart.reduce((sum,v)=>sum+v.qty,0),total=cart.reduce((sum,v)=>sum+v.price*v.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=rupiah(total);
  const box=document.getElementById("cartItems");
  if(!cart.length){box.innerHTML='<p class="empty-cart">Belum ada kendaraan pilihan ♡</p>';return;}
  box.innerHTML=cart.map(v=>`<div class="cart-item"><img src="${v.image}" alt="${v.name}">
    <div><h4>${v.name}</h4><p>${rupiah(v.price)} · ${v.year}</p>
    <div class="qty"><button onclick="changeQty(${v.id},-1)">−</button><span>${v.qty}</span><button onclick="changeQty(${v.id},1)">+</button></div></div>
    <button class="remove" onclick="removeItem(${v.id})" aria-label="Hapus">×</button></div>`).join("");
}
function openCart(){document.getElementById("cartPanel").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartPanel").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");renderProducts(btn.dataset.filter);
}));
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){alert("Belum ada kendaraan di keranjang.");return;}
  const list=cart.map(v=>`${v.name} (${v.qty} unit)`).join("\\n");
  alert(`Terima kasih telah memilih BlueDrive!\\n\\nPilihan kendaraan:\\n${list}\\n\\nEstimasi total: ${rupiah(cart.reduce((s,v)=>s+v.price*v.qty,0))}\\n\\nIni hanya simulasi. Hubungi dealer untuk cek unit dan proses transaksi.`);
});
renderProducts();renderCart();
