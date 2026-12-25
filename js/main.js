/* ============ الزهراء — منطق المتجر ============ */
(function(){
"use strict";

/* رقم واتساب بصيغة دولية بدون + (ماليزيا 60 + 11-1188 5491) */
var WA_NUMBER = "601111885491";
var STORE = "الزهراء (ZAHRA Collection)";

var CATS = {
  women:{label:"الملابس النسائية", emoji:"👗"},
  youth:{label:"الملابس الشبابية", emoji:"👕"},
  abaya:{label:"العبايات", emoji:"🧕"},
  hijab:{label:"الحجابات والإكسسوارات", emoji:"🌸"}
};

var PRODUCTS = [
  {id:1, name:"عباية ليل المفتوحة المطرزة", cat:"abaya", price:149, old:219, badge:"خصم 32%", desc:"عباية مفتوحة بلون أسود فاخر مع تطريز ذهبي هادئ على الأكمام — خامة انسيابية مريحة للمناسبات والإطلالات اليومية.", sizes:"S — XXL", colors:"أسود · كحلي · زيتي", img:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"},
  {id:2, name:"فستان سهرة بيج أنيق", cat:"women", price:179, old:249, badge:"الأكثر طلباً", desc:"فستان سهرة بقصّة انسيابية ولون بيج راقٍ يليق بالمناسبات — قماش ناعم بسقوط جميل على الجسم.", sizes:"S — XL", colors:"بيج · وردي · سماوي", img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80"},
  {id:3, name:"عباية كلاسيك سوداء بقماش كريب", cat:"abaya", price:119, old:159, badge:"جديد", desc:"عباية سوداء كلاسيكية بقماش كريب لا يتجعد، قصّة واسعة محتشمة تناسب الجامعة والعمل والخروج اليومي.", sizes:"S — XXL", colors:"أسود", img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"},
  {id:4, name:"قميص شبابي كاجوال مخطط", cat:"youth", price:79, old:109, badge:"خصم 28%", desc:"قميص شبابي عصري بخامة قطنية خفيفة، مناسب للإطلالات اليومية والجامعة — قصّة مريحة وألوان هادئة.", sizes:"M — XXL", colors:"أبيض · بيج · أزرق", img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"},
  {id:5, name:"طقم نسائي صيفي ملوّن", cat:"women", price:129, old:169, badge:"جديد", desc:"طقم صيفي خفيف بألوان مرحة — بلوزة وتنورة بقماش يتنفس، مثالي لأجواء ماليزيا الدافئة.", sizes:"S — XL", colors:"زهري · أصفر · أخضر نعناعي", img:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80"},
  {id:6, name:"تيشيرت شبابي بطبعة عصرية", cat:"youth", price:55, old:75, badge:"خصم 27%", desc:"تيشيرت قطني بطبعة عصرية بسيطة — أساسي في خزانة كل شاب، متوفر بعدة ألوان.", sizes:"S — XXL", colors:"أبيض · أسود · رمادي · أخضر", img:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80"},
  {id:7, name:"حجاب شيفون ناعم — باقة ألوان", cat:"hijab", price:35, old:49, badge:"خصم 29%", desc:"حجاب شيفون خفيف لا ينزلق، متوفر بباقة ألوان هادئة تناسب كل إطلالاتك اليومية.", sizes:"مقاس موحّد", colors:"بيج · وردي · رمادي · أسود · أبيض", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80"},
  {id:8, name:"بلوزة نسائية بأكمام واسعة", cat:"women", price:89, old:119, badge:"الأكثر طلباً", desc:"بلوزة أنيقة بأكمام واسعة وقماش انسيابي — تنسق مع الجينز أو التنورة لإطلالة يومية راقية.", sizes:"S — XL", colors:"أبيض · بيج · وردي", img:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80"},
  {id:9, name:"جاكيت شبابي خفيف (بومبر)", cat:"youth", price:139, old:189, badge:"جديد", desc:"جاكيت بومبر خفيف بتصميم عصري — طبقة مثالية فوق التيشيرت في الأجواء المعتدلة.", sizes:"M — XL", colors:"أسود · زيتي · كحلي", img:"https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80"},
  {id:10, name:"عباية ملونة بأطراف مخرّمة", cat:"abaya", price:135, old:185, badge:"خصم 27%", desc:"عباية بألوان هادئة وأطراف مخرّمة رقيقة — لمسة أنثوية ناعمة لإطلالة يومية مميزة.", sizes:"S — XXL", colors:"بيج · موكا · أخضر زيتوني", img:"https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=800&q=80"},
  {id:11, name:"تنورة نسائية طويلة بقماش انسيابي", cat:"women", price:99, old:139, badge:"خصم 29%", desc:"تنورة طويلة واسعة بقماش انسيابي مريح — خيار عملي وأنيق للجامعة والخروج.", sizes:"S — XL", colors:"أسود · بيج · بني", img:"https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=800&q=80"},
  {id:12, name:"حقيبة يد نسائية أنيقة", cat:"hijab", price:95, old:129, badge:"جديد", desc:"حقيبة يد بتصميم أنيق وخامة متينة — تكمل إطلالتك وتتسع لاحتياجاتك اليومية.", sizes:"متوسط", colors:"بيج · أسود · بني", img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80"},
  {id:13, name:"هودي شبابي بقبعة", cat:"youth", price:99, old:135, badge:"الأكثر طلباً", desc:"هودي شبابي مريح بقبعة وجيب أمامي — قماش قطني سميك يدوم طويلاً.", sizes:"M — XXL", colors:"رمادي · أسود · أخضر غامق", img:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"},
  {id:14, name:"عباية مناسبات مطرزة بالذهبي", cat:"abaya", price:199, old:279, badge:"خصم 29%", desc:"عباية مناسبات فاخرة بتطريز ذهبي على الصدر والأكمام — حضور لافت للمناسبات الخاصة.", sizes:"S — XXL", colors:"أسود · كحلي", img:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80"},
  {id:15, name:"فستان صيفي قصير ملوّن", cat:"women", price:109, old:149, badge:"جديد", desc:"فستان صيفي خفيف بنقشة مرحة — راحة وأناقة في قطعة واحدة لأيام الصيف.", sizes:"S — XL", colors:"أحمر · أزرق · أصفر", img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80"},
  {id:16, name:"طقم حجاب وإكسسوارات هدية", cat:"hijab", price:69, old:95, badge:"خصم 27%", desc:"باقة هدية تجمع حجاباً ناعماً مع إكسسوارات متناسقة — هدية مثالية لمن تحبين.", sizes:"مقاس موحّد", colors:"وردي · بيج · لافندر", img:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80"}
];

/* ====== أدوات ====== */
function $(s,ctx){ return (ctx||document).querySelector(s); }
function $all(s,ctx){ return Array.prototype.slice.call((ctx||document).querySelectorAll(s)); }
function fmt(n){ return n.toLocaleString("en-MY"); }
function waLink(text){ return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text); }
function esc(s){ return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];}); }

function discount(p){ return p.old ? Math.round((1 - p.price/p.old)*100) : 0; }
function badgeClass(p){
  if(!p.badge) return "";
  if(/جديد/.test(p.badge)) return "new";
  if(/الأكثر/.test(p.badge)) return "hot";
  return "";
}

/* رسالة واتساب حسب القسم */
function catMessage(key){
  var c = CATS[key];
  if(!c) return "مرحباً متجر " + STORE + "، أود الاستفسار عن منتجاتكم 🌸";
  return "مرحباً متجر " + STORE + " 👋\nأود الاستفسار عن قسم " + c.label + " " + c.emoji + "\nهل يمكنكم إرسال أحدث الموديلات والأسعار؟ شكراً لكم 🌸";
}
/* رسالة واتساب حسب المنتج */
function productMessage(p){
  var c = CATS[p.cat];
  var lines = [
    "مرحباً متجر " + STORE + " 👋",
    "أود طلب / الاستفسار عن هذا المنتج:",
    "🛍️ " + p.name,
    "📂 القسم: " + (c ? c.label : p.cat),
    "💰 السعر: RM " + fmt(p.price) + (p.old ? " (بدلاً من RM " + fmt(p.old) + ")" : ""),
    p.sizes ? "📏 المقاسات: " + p.sizes : "",
    p.colors ? "🎨 الألوان: " + p.colors : "",
    "هل القطعة متوفرة؟ وكيف يتم التوصيل والدفع؟ شكراً 🌸"
  ];
  return lines.filter(Boolean).join("\n");
}

/* ====== عرض المنتجات ====== */
function priceHTML(p){
  var h = '<span class="price">RM ' + fmt(p.price) + '</span>';
  if(p.old) h += '<span class="old-price">RM ' + fmt(p.old) + '</span><span class="save">وفّري ' + discount(p) + '%</span>';
  return h;
}
function cardHTML(p, inOffers){
  var bc = badgeClass(p);
  return '<article class="product-card" data-id="'+p.id+'">'
    + '<div class="product-media" data-view="'+p.id+'" role="button" tabindex="0" aria-label="عرض تفاصيل '+esc(p.name)+'">'
    + (p.badge ? '<span class="badge '+bc+'">'+esc(p.badge)+'</span>' : '')
    + '<img src="'+p.img+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.src=\'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80\'">'
    + '</div>'
    + '<div class="product-body">'
    + '<h3>'+esc(p.name)+'</h3>'
    + '<p class="desc">'+esc(p.desc)+'</p>'
    + '<div class="price-row">'+priceHTML(p)+'</div>'
    + '<p class="meta">📂 '+(CATS[p.cat]?CATS[p.cat].label:p.cat)+' · 📏 '+esc(p.sizes||"")+'</p>'
    + '<div class="product-actions">'
    + '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="'+waLink(productMessage(p))+'">💬 اطلبي واتساب</a>'
    + '<button class="btn btn-view btn-sm" data-view="'+p.id+'">التفاصيل</button>'
    + '</div></div></article>';
}

var offersGrid = $("#offersGrid"), productsGrid = $("#productsGrid");
var offerProducts = PRODUCTS.filter(function(p){ return p.old && discount(p) >= 27; }).slice(0,6);
offersGrid.innerHTML = offerProducts.map(function(p){ return cardHTML(p,true); }).join("");

var currentFilter = "all", currentQuery = "";
function renderShop(){
  var list = PRODUCTS.filter(function(p){
    var okFilter = currentFilter==="all" || (currentFilter==="offers" ? !!(p.old && discount(p)>=27) : p.cat===currentFilter);
    var q = currentQuery.trim();
    var okQuery = !q || (p.name+" "+p.desc+" "+(CATS[p.cat]?CATS[p.cat].label:"")).toLowerCase().indexOf(q.toLowerCase()) > -1;
    return okFilter && okQuery;
  });
  productsGrid.innerHTML = list.map(function(p){ return cardHTML(p,false); }).join("");
  $("#emptyMsg").hidden = list.length > 0;
  var note = $("#resultsNote");
  if(currentQuery) note.textContent = "نتائج البحث عن «"+currentQuery+"»: "+list.length+" قطعة";
  else if(currentFilter!=="all") note.textContent = "عرض "+list.length+" قطعة";
  else note.textContent = "";
  bindViewButtons();
}
renderShop();

/* ====== التصفية ====== */
$all(".filter-btn").forEach(function(btn){
  btn.addEventListener("click", function(){ setFilter(btn.getAttribute("data-filter")); });
});
function setFilter(f){
  currentFilter = f;
  $all(".filter-btn").forEach(function(b){ b.classList.toggle("active", b.getAttribute("data-filter")===f); });
  renderShop();
}

/* أزرار الأقسام والروابط السريعة */
$all("[data-shop-cat]").forEach(function(b){
  b.addEventListener("click", function(){
    setFilter(b.getAttribute("data-shop-cat"));
    document.getElementById("shop").scrollIntoView({behavior:"smooth"});
  });
});
$all("[data-goto-cat]").forEach(function(a){
  a.addEventListener("click", function(){ setFilter(a.getAttribute("data-goto-cat")); });
});

/* ====== روابط واتساب حسب القسم ====== */
$all("[data-wa-cat]").forEach(function(a){
  a.href = waLink(catMessage(a.getAttribute("data-wa-cat")));
});
var generalWa = $("[data-wa-general]");
if(generalWa) generalWa.href = waLink(catMessage("general"));
var waFloat = $("#waFloat");
if(waFloat) waFloat.href = waLink(catMessage("general"));

/* ====== النافذة المنبثقة ====== */
var modal = $("#productModal");
function openProduct(id){
  var p = PRODUCTS.filter(function(x){ return x.id===id; })[0];
  if(!p) return;
  $("#modalImg").src = p.img;
  $("#modalImg").alt = p.name;
  var badge = $("#modalBadge");
  badge.textContent = p.badge || "";
  badge.className = "badge " + badgeClass(p);
  badge.style.display = p.badge ? "" : "none";
  $("#modalTitle").textContent = p.name;
  $("#modalDesc").textContent = p.desc;
  $("#modalSizes").textContent = "📏 المقاسات: " + (p.sizes||"—");
  $("#modalColors").textContent = "🎨 الألوان: " + (p.colors||"—");
  $("#modalPrice").innerHTML = priceHTML(p);
  $("#modalWa").href = waLink(productMessage(p));
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeProduct(){ modal.hidden = true; document.body.style.overflow = ""; }
function bindViewButtons(){
  $all("[data-view]").forEach(function(el){
    if(el._bound) return; el._bound = true;
    el.addEventListener("click", function(){ openProduct(parseInt(el.getAttribute("data-view"),10)); });
    el.addEventListener("keydown", function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); openProduct(parseInt(el.getAttribute("data-view"),10)); } });
  });
}
bindViewButtons();
$all("[data-close]", modal).forEach(function(el){ el.addEventListener("click", closeProduct); });
document.addEventListener("keydown", function(e){ if(e.key==="Escape" && !modal.hidden) closeProduct(); });

/* ====== البحث ====== */
var searchBar = $("#searchBar"), searchInput = $("#searchInput");
$("#searchToggle").addEventListener("click", function(){
  searchBar.hidden = !searchBar.hidden;
  if(!searchBar.hidden) searchInput.focus();
});
searchInput.addEventListener("input", function(){
  currentQuery = searchInput.value;
  renderShop();
  if(currentQuery.trim()) document.getElementById("shop").scrollIntoView({behavior:"smooth"});
});

/* ====== نموذج التواصل ====== */
$("#contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  var name = $("#cfName").value.trim();
  var cat = $("#cfCat").value;
  var msg = $("#cfMsg").value.trim();
  var c = CATS[cat];
  var lines = ["مرحباً متجر " + STORE + " 👋"];
  if(name) lines.push("اسمي: " + name);
  lines.push(c ? ("أستفسر عن قسم " + c.label + " " + c.emoji + ":") : "عندي استفسار:");
  if(msg) lines.push(msg);
  lines.push("شكراً لكم 🌸");
  window.open(waLink(lines.join("\n")), "_blank");
});

/* ====== العدّاد التنازلي لعروض اليوم ====== */
function tickCountdown(){
  var now = new Date();
  var end = new Date(now); end.setHours(23,59,59,999);
  var diff = Math.max(0, end - now);
  var h = Math.floor(diff/3600000), m = Math.floor(diff%3600000/60000), s = Math.floor(diff%60000/1000);
  function pad(n){ return (n<10?"0":"")+n; }
  var el = $("#countdown");
  if(el) el.textContent = pad(h)+":"+pad(m)+":"+pad(s);
}
tickCountdown(); setInterval(tickCountdown, 1000);

/* ====== القائمة الجوالية ====== */
$("#burgerBtn").addEventListener("click", function(){ $("#mainNav").classList.toggle("open"); });
$all("#mainNav a").forEach(function(a){ a.addEventListener("click", function(){ $("#mainNav").classList.remove("open"); }); });

/* ====== ظهور تدريجي عند التمرير ====== */
if("IntersectionObserver" in window){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, {threshold:.12});
  $all(".reveal").forEach(function(el){ io.observe(el); });
} else {
  $all(".reveal").forEach(function(el){ el.classList.add("visible"); });
}

/* ====== سنة التذييل ====== */
$("#year").textContent = new Date().getFullYear();
})();
