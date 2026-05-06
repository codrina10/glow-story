/* ═══════════════════════════════════════
   GlowStory – app.js
   ═══════════════════════════════════════ */

/* ══════════════ DATA ══════════════ */

const PRODUCTS = [
  { id:1, name:"Vitamin C Brightening Serum", brand:"The Ordinary", cat:"serum", emoji:"🧴", rating:4.8, reviews:234, desc:"Ser cu 15% vitamina C pentru luminozitate și uniformizare.", badge:"Best Seller" },
  { id:2, name:"Gentle Foaming Cleanser", brand:"CeraVe", cat:"cleanser", emoji:"🫧", rating:4.6, reviews:189, desc:"Demachiant spumant pentru pielea sensibilă, fără parfum." },
  { id:3, name:"SPF 50+ Daily Sunscreen", brand:"La Roche-Posay", cat:"spf", emoji:"☀️", rating:4.9, reviews:412, desc:"Protecție solară zilnică, textură ușoară, fără alb.", badge:"#1 Recomandat" },
  { id:4, name:"Hyaluronic Acid Moisturizer", brand:"Neutrogena", cat:"moisturizer", emoji:"💧", rating:4.5, reviews:156, desc:"Cremă hidratantă cu acid hialuronic triplu pentru 48h hidratare." },
  { id:5, name:"Retinol Night Cream 0.3%", brand:"Paula's Choice", cat:"moisturizer", emoji:"🌙", rating:4.7, reviews:98, desc:"Cremă de noapte cu retinol pentru reducerea ridurilor fine.", badge:"Nou" },
  { id:6, name:"Exfoliating Toner AHA/BHA", brand:"Cosrx", cat:"serum", emoji:"✨", rating:4.6, reviews:203, desc:"Toner exfoliant blând cu AHA și BHA pentru pori curați." },
  { id:7, name:"Overnight Sleeping Mask", brand:"Laneige", cat:"mask", emoji:"😴", rating:4.8, reviews:317, desc:"Mască de noapte cu complexul Water Sleeping pentru piele plumpă." },
  { id:8, name:"Micellar Water 3-in-1", brand:"Bioderma", cat:"cleanser", emoji:"🌸", rating:4.7, reviews:524, desc:"Apă micelară demachiantă pentru față, ochi și buze." },
  { id:9, name:"Niacinamide 10% + Zinc 1%", brand:"The Ordinary", cat:"serum", emoji:"💊", rating:4.5, reviews:288, desc:"Ser cu niacinamidă pentru pori dilatați și sebum excesiv." },
  { id:10, name:"Centella Cica Cream", brand:"Dr. Jart+", cat:"moisturizer", emoji:"🌿", rating:4.6, reviews:143, desc:"Cremă calmantă cu extract de centella pentru piele iritată.", badge:"K-Beauty" },
  { id:11, name:"Clay Purifying Mask", brand:"Innisfree", cat:"mask", emoji:"🏺", rating:4.4, reviews:91, desc:"Mască de argilă pentru purificarea porilor și controlul sebumului." },
  { id:12, name:"SPF 30 Tinted Moisturizer", brand:"Elta MD", cat:"spf", emoji:"🌟", rating:4.7, reviews:177, desc:"Hidratant nuanțat cu SPF 30 pentru un ten uniform, natural." },
];

const REVIEWS = [
  { id:1, user:"Maria D.", avatar:"M", rating:5, product:"Vitamin C Brightening Serum", title:"Pielea mea a strălucit literalmente!", text:"Am folosit acest ser timp de 3 luni și diferența este uluitoare. Petele mele post-acneice s-au estompat vizibil, iar tenul arată mult mai uniform. L-aș recomanda tuturor!", date:"12 Mar 2025", isNew:false, isPremium:false },
  { id:2, user:"Elena P.", avatar:"E", rating:4, product:"SPF 50+ Daily Sunscreen", title:"Cel mai bun SPF pe care l-am testat", text:"În sfârșit un SPF care nu lasă albeață și nu mă face să arăt ca un vampir. Textura este incredibil de ușoară, perfect sub makeup.", date:"10 Mar 2025", isNew:false, isPremium:false },
  { id:3, user:"Ioana S.", avatar:"I", rating:5, product:"Overnight Sleeping Mask", title:"M-am trezit cu pielea unui bebeluș", text:"Masca aceasta este magie pură. O aplic seara, dorm liniștită, și dimineața pielea mea este atât de hidratată și pufoasă. Merita fiecare bănuț!", date:"8 Mar 2025", isNew:false, isPremium:false },
  { id:4, user:"Ana R.", avatar:"A", rating:3, product:"Retinol Night Cream 0.3%", title:"Bună, dar necesită răbdare", text:"Retinolul a cauzat inițial o ușoară iritare, dar după 4-6 săptămâni pielea s-a adaptat. Acum observ o textură îmbunătățită. Nu pentru începători!", date:"5 Mar 2025", isNew:false, isPremium:false },
  { id:5, user:"Diana M.", avatar:"D", rating:5, product:"Hyaluronic Acid Moisturizer", title:"Hidratare de lungă durată – promisă și livrată!", text:"Crema aceasta chiar hidratează pentru 48h cum promite. O folosesc dimineața și seara și pielea mea nu mai arată niciodată obosită. Prețul este imbatabil pentru calitate.", date:"3 Mar 2025", isNew:false, isPremium:false },
  { id:6, user:"Raluca T.", avatar:"R", rating:4, product:"Gentle Foaming Cleanser", title:"Ideal pentru pielea sensibilă", text:"Am pielea extrem de sensibilă și am încercat zeci de demachianți. Acesta nu mi-a provocat niciodată roșeață sau iritare. Simplu, eficient, accesibil.", date:"1 Mar 2025", isNew:false, isPremium:false },
  { id:7, user:"Cristina V.", avatar:"C", rating:5, product:"Niacinamide 10% + Zinc 1%", title:"Porii mei au dispărut (aproape)!", text:"Exagerez puțin, dar serul cu niacinamidă a redus vizibil porii dilatați în doar 2 săptămâni. Plus că tenul gras mi-a devenit mult mai mat spre seară.", date:"27 Feb 2025", isNew:false, isPremium:false },
  { id:8, user:"Andrada B.", avatar:"A", rating:4, product:"Centella Cica Cream", title:"Salvatoarea pielii iritarte!", text:"Pielea mea reacționează des la produse noi. Crema cu centella a calmat-o instant. O folosesc ori de câte ori am o zi cu piele 'supărată' și funcționează de fiecare dată.", date:"25 Feb 2025", isNew:false, isPremium:false },
  // ── PREMIUM EXCLUSIVE REVIEWS ──
  { id:101, user:"Dr. Anca Marinescu", avatar:"D", rating:5, product:"Paula's Choice BHA Exfoliant", title:"[EXCLUSIV] Analiza dermatologică completă: BHA vs AHA", text:"Ca dermatolog cu 12 ani de experiență, pot confirma că acest BHA 2% este unul din puținele produse OTC care livrează rezultate comparabile cu tratamentele din cabinet. Mecanismul de acțiune: acidul salicilic penetrează foliculul pilosebaceu și dizolvă sebumul solidificat, reducând comedonii la sursa lor. Recomandat pentru: acnee comedoniană, pori dilatați, tendință grasă. Evitați dacă: sensibili la aspirină (același grup chimic).", date:"15 Mar 2025", isNew:false, isPremium:true },
  { id:102, user:"Mihaela B. — Esthetician", avatar:"M", rating:5, product:"SkinCeuticals C E Ferulic", title:"[EXCLUSIV] De ce vitamina C de 160€ merită fiecare bănuț", text:"Am testat peste 40 de seruri cu vitamina C în 8 ani de practică. SkinCeuticals C E Ferulic este singura formulare care combină L-ascorbic acid 15% cu vitamina E și acid ferulic în proporțiile exacte certificate de studii clinice (Duke University, 2005). Stabilitatea formulei este incomparabilă — restul oxidează în 1-2 luni. Da, prețul e brutal. Dar îl împarți în cost per utilizare — e mai ieftin decât o sesiune de rejuvenare.", date:"12 Mar 2025", isNew:false, isPremium:true },
  { id:103, user:"Teodora N. — Beauty Editor", avatar:"T", rating:4, product:"The Ordinary Retinol 1%", title:"[EXCLUSIV] Ghidul complet de introducere a retinolului", text:"Retinolul este cel mai studiat ingredient anti-aging, dar și cel mai prost utilizat. Eroarea #1: se începe cu concentrație prea mare. Eroarea #2: se aplică pe pielea umedă (potențează iritarea). Eroarea #3: nu se folosește SPF a doua zi. Protocolul corect: începeți cu 0.025%, 1x/săptămână, pe piele complet uscată, sub hidratant (metoda sandwich). Creșteți la 0.05% după 8 săptămâni dacă tolerați. La 0.1% veți vedea primele rezultate reale vizibile.", date:"8 Mar 2025", isNew:false, isPremium:true },
];

const PERSONALIZED_ROUTINES = [
  { title:"Rutina Anti-Pete (Dimineață)", skin:"Piele mixtă · Hiperpigmentare", steps:["Cleanser blând cu niacinamidă (CeraVe Hydrating)","Toner cu acid mandelic 5% — 3x/săptămână","Vitamina C 20% (SkinCeuticals sau Mad Hippie)","Ecran solar SPF 50+ cu zinc oxide (no white cast)","Evită parfumul — agravează petele!"] },
  { title:"Rutina Anti-Pori (Seară)", skin:"Piele mixtă · Pori dilatați", steps:["Double cleanse: ulei + cleanser apos","BHA 2% — 2x/săptămână (luni & joi)","Niacinamidă 10% — în restul nopților","Retinol 0.05% — vineri seara (build up lent)","Cremă ușoară non-comedogenică"] },
  { title:"Boost Hidratare Intensă", skin:"Barieră cutanată slăbită", steps:["Cleanser fără sulfați (pH 5.5)","Esență cu ceramide și acid hialuronic x3","Ser cu peptide (reparare barieră)","Cremă oclusivă cu shea butter seara","Humidifier noaptea — diferență vizibilă în 2 săptămâni"] },
  { title:"Protocolul Lunar — Reset", skin:"Toate tipurile de piele", steps:["Săptămâna 1-2: fără activi, doar hidratare și SPF","Săptămâna 3: reintroduci un activ pe rând","Săptămâna 4: rutina completă + mască nutritivă","Fă patch test la fiecare produs nou (48h gât)","Fotografiezi pielea la start și la final de lună"] },
];

const PROFILE_MY_REVIEWS = [
  { id:201, rating:5, product:"Laneige Sleeping Mask", title:"Rutina mea de vineri seară ✨", text:"Ador această mască! O folosesc ca ritual de relaxare vineri seara. Pielea arată fresh toată weekendul.", date:"15 Mar 2025", isPremiumUser:false },
  { id:202, rating:4, product:"The Ordinary Vitamin C 15%", title:"Văd rezultate după 6 săptămâni", text:"Am început cu 5% și am trecut la 15%. Petele mi s-au redus vizibil. Atenție — folosiți SPF zilnic când folosiți vitamina C!", date:"2 Mar 2025", isPremiumUser:false },
];

// ── Premium State ──
let isPremium = localStorage.getItem("glowstory_premium") === "true";
let userFavorites = JSON.parse(localStorage.getItem("glowstory_favorites") || "[]");

const ROUTINES = {
  morning: [
    { num:1, icon:"🫧", name:"Curățare blândă", time:"1-2 min", desc:"Folosește un demachiant blând cu apă călduță pentru a înlătura sebumul de noapte. Nu este nevoie de un cleanser puternic dimineața.", products:["CeraVe Foaming Cleanser", "La Roche-Posay Hydrating Cleanser"] },
    { num:2, icon:"💊", name:"Toner / Esență", time:"30 sec", desc:"Aplică un toner hidratant sau o esență pentru a pregăti pielea să absoarbă mai bine produsele următoare.", products:["SK-II Facial Treatment Essence", "Pyunkang Yul Toner"] },
    { num:3, icon:"✨", name:"Ser activ", time:"1 min", desc:"Aplică câteva picături de ser cu vitamina C pentru antioxidanți și protecție împotriva radicalilor liberi pe parcursul zilei.", products:["The Ordinary Vitamin C 15%", "SkinCeuticals C E Ferulic"] },
    { num:4, icon:"💧", name:"Hidratant", time:"1 min", desc:"Aplică o cremă hidratantă adaptată tipului tău de piele. Patting, nu frecat, pentru o absorbție mai bună.", products:["Neutrogena Hydro Boost", "Laneige Water Bank Cream"] },
    { num:5, icon:"☀️", name:"SPF – obligatoriu!", time:"1 min", desc:"Ultimul pas dimineața este ÎNTOTDEAUNA protecție solară cu SPF minim 30, chiar și în zilele înnorate. Este cel mai eficient anti-aging.", products:["La Roche-Posay SPF 50+", "EltaMD UV Clear SPF 46"] },
  ],
  evening: [
    { num:1, icon:"🌸", name:"Demachiere dublă", time:"3-5 min", desc:"Începe cu un ulei sau balsam de curățare pentru a dizolva SPF-ul și machiajul, urmat de un demachiant apos pentru curățare completă.", products:["DHC Deep Cleansing Oil", "Bioderma Micellar Water"] },
    { num:2, icon:"🧖", name:"Exfoliere (2-3x/săptămână)", time:"5 min", desc:"Folosește un exfoliant chimic cu AHA/BHA de 2-3 ori pe săptămână pentru a îndepărta celulele moarte și a îmbunătăți textura pielii.", products:["Cosrx AHA/BHA Toner", "The Ordinary Glycolic 7%"] },
    { num:3, icon:"💊", name:"Ser tratament", time:"1 min", desc:"Seara este momentul perfect pentru seruri active: retinol, peptide sau acid azaleic. Începe lent cu retinolul – 1-2x pe săptămână.", products:["Paula's Choice Retinol 0.3%", "The Inkey List Retinol"] },
    { num:4, icon:"👁️", name:"Cremă de ochi", time:"30 sec", desc:"Aplică blând cu inelarul o cantitate mică de cremă de ochi în jurul orbitei. Nu mai aproape de linia cililor.", products:["Kiehl's Avocado Eye Cream", "Cetaphil Eye Cream"] },
    { num:5, icon:"🌙", name:"Cremă de noapte / Mască", time:"1 min", desc:"Finalizează cu o cremă nutritivă de noapte sau o mască sleeping mask 2-3x pe săptămână pentru hidratare intensivă și recuperare nocturnă.", products:["Laneige Sleeping Mask", "Tatcha Water Cream"] },
  ]
};

const TIPS = [
  { emoji:"🌡️", title:"Patch test obligatoriu", text:"Testează orice produs nou pe zona gâtului timp de 48h înainte de a-l aplica pe față." },
  { emoji:"⏰", title:"Layering corect", text:"Aplică produsele de la cel mai subțire la cel mai gros: toner → ser → cremă → ulei." },
  { emoji:"💤", title:"Doarme pielea", text:"Între orele 22 și 02, pielea se regenerează cel mai activ. Maximizează cu o rutină de seară completă." },
  { emoji:"💦", title:"Hidratarea internă", text:"Minim 2L de apă zilnic completează orice rutină topică. Pielea reflectă hidratarea din interior." },
  { emoji:"🥗", title:"Alimentație pro-glow", text:"Omega-3, vitamina E și antioxidanții din alimente îmbunătățesc suplimentar aspectul pielii." },
  { emoji:"🧴", title:"SPF este anti-aging #1", text:"80% din îmbătrânirea pielii este cauzată de soare. SPF zilnic este cel mai eficient anti-aging." },
];

/* ══════════════ STATE ══════════════ */
let activeProductCat = "all";
let activeProductMinRating = 0;
let productSearchQuery = "";
let activeReviewMinRating = 0;
let currentPage = "home";
let reviewRatingSelected = 0;
let userReviews = [];

/* ══════════════ UTILS ══════════════ */
function starsHTML(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = "★".repeat(full);
  if (half) s += "½";
  s += "☆".repeat(5 - full - (half ? 1 : 0));
  return s;
}

function avatarColor(letter) {
  const colors = [
    "linear-gradient(135deg,#e8b4b8,#d4878e)",
    "linear-gradient(135deg,#b8d4e8,#87aed4)",
    "linear-gradient(135deg,#b8e8c4,#87d496)",
    "linear-gradient(135deg,#e8d4b8,#d4a687)",
    "linear-gradient(135deg,#d4b8e8,#a887d4)",
  ];
  return colors[letter.charCodeAt(0) % colors.length];
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 3200);
}

/* ══════════════ NAVIGATION ══════════════ */
function navigateTo(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(n => n.classList.remove("active"));

  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) { pageEl.classList.add("active"); window.scrollTo({ top: 0, behavior: "smooth" }); }

  const navEl = document.querySelector(`.nav-link[data-page="${page}"]`);
  if (navEl) navEl.classList.add("active");

  currentPage = page;

  // Close mobile nav
  document.getElementById("main-nav").classList.remove("open");
}

/* ══════════════ RENDER PRODUCTS ══════════════ */
function renderProductCard(p) {
  const ratingStars = starsHTML(p.rating);
  const isFav = userFavorites.includes(p.id);
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        <span class="product-emoji">${p.emoji}</span>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <button class="product-wishlist ${isFav ? "active":""}" data-pid="${p.id}" title="${isPremium ? "Adaugă la favorite" : "Favorite — doar Premium"}">♥</button>
      </div>
      <div class="product-body">
        <p class="product-cat">${p.cat}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-rating">
            <span class="stars">${ratingStars}</span>
            <span class="rating-num">${p.rating} (${p.reviews})</span>
          </div>
          <button class="btn-details" data-pid="${p.id}">Vezi detalii</button>
        </div>
      </div>
    </div>`;
}

function renderHomeProducts() {
  const grid = document.getElementById("home-products-grid");
  const top = PRODUCTS.slice(0, 4);
  grid.innerHTML = top.map(p => renderProductCard(p)).join("");
  attachCardEvents(grid);
}

function renderProductsPage() {
  const filtered = PRODUCTS.filter(p => {
    const catOk = activeProductCat === "all" || p.cat === activeProductCat;
    const ratingOk = p.rating >= activeProductMinRating;
    const searchOk = p.name.toLowerCase().includes(productSearchQuery.toLowerCase()) ||
                     p.brand.toLowerCase().includes(productSearchQuery.toLowerCase());
    return catOk && ratingOk && searchOk;
  });

  const grid = document.getElementById("products-grid");
  const noRes = document.getElementById("products-no-results");
  grid.innerHTML = filtered.map(p => renderProductCard(p)).join("");
  noRes.classList.toggle("hidden", filtered.length > 0);
  attachCardEvents(grid);
}

function attachCardEvents(container) {
  container.querySelectorAll(".product-wishlist").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      if (!isPremium) {
        showToast("🔒 Salvarea la favorite este disponibilă doar pentru utilizatoarele Premium!");
        setTimeout(() => navigateTo("profil"), 1200);
        return;
      }
      const pid = parseInt(btn.dataset.pid);
      const idx = userFavorites.indexOf(pid);
      if (idx === -1) {
        userFavorites.push(pid);
        btn.classList.add("active");
        showToast("✦ Adăugat la favorite!");
      } else {
        userFavorites.splice(idx, 1);
        btn.classList.remove("active");
        showToast("Eliminat din favorite");
      }
      localStorage.setItem("glowstory_favorites", JSON.stringify(userFavorites));
      updateFavCount();
      renderFavorites();
    });
  });
  container.querySelectorAll(".btn-details").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      const pid = parseInt(btn.dataset.pid);
      const p = PRODUCTS.find(x => x.id === pid);
      if (p) showToast(`✦ ${p.name} – ${p.rating}★ · ${p.reviews} review-uri`);
    });
  });
}

function renderReviewsBlog() {
  const allReviews = [...REVIEWS, ...userReviews];
  const filtered = allReviews.filter(r => r.rating >= activeReviewMinRating);
  const blog = document.getElementById("reviews-blog");
  if (!blog) return;

  // Show premium exclusive teaser banner for free users
  const premiumCount = filtered.filter(r => r.isPremium).length;
  const bannerHTML = (!isPremium && premiumCount > 0) ? `
    <div class="review-exclusive-banner">
      <p>✦ <strong>${premiumCount} review-uri exclusive</strong> de la dermatologi și beauty experți sunt disponibile doar pentru utilizatoarele Premium.</p>
      <button class="btn btn-premium" style="padding:8px 18px;font-size:.82rem" data-page="profil">Unlock Premium →</button>
    </div>` : "";

  blog.innerHTML = bannerHTML + filtered.map(r => {
    const premiumBadge = r.isPremiumUser ? `<span class="review-premium-badge">✦ Premium</span>` : "";
    const isLocked = r.isPremium && !isPremium;
    return `
    <article class="review-blog-item ${isLocked ? "review-locked-overlay" : ""}" data-rid="${r.id}" ${isLocked ? 'onclick="navigateTo(\'profil\')"' : ""}>
      <div class="review-blog-left">
        <div class="reviewer-avatar-lg" style="background:${avatarColor(r.avatar)}">${r.avatar}</div>
        <div>
          <div class="reviewer-name-sm">${r.user}${premiumBadge}</div>
          <div class="reviewer-date-sm">${r.date}</div>
        </div>
      </div>
      <div class="review-blog-body">
        <p class="review-blog-product">📦 ${r.product}${r.isPremium ? ' <span class="si-tag" style="font-size:.68rem">✦ Exclusiv Premium</span>' : ""}</p>
        <h3 class="review-blog-title">${r.title}</h3>
        <div class="review-blog-stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)} <span style="font-size:.8rem;color:var(--text-muted)">${r.rating}/5</span></div>
        <p class="review-blog-text">${isLocked ? r.text.slice(0, 80) + "…" : r.text}</p>
        ${r.isNew ? '<span class="review-new-badge">✦ Nou adăugat</span>' : ""}
      </div>
    </article>`;
  }).join("");

  // Re-attach nav events for premium buttons inside reviews
  blog.querySelectorAll("[data-page]").forEach(el => {
    el.addEventListener("click", e => { e.preventDefault(); navigateTo(el.dataset.page); });
  });
}

/* ══════════════ RENDER ROUTINES ══════════════ */
function renderRoutines() {
  ["morning", "evening"].forEach(type => {
    const panel = document.getElementById(`routine-${type}`);
    panel.innerHTML = `
      <div class="routine-steps">
        ${ROUTINES[type].map(s => `
          <div class="routine-step">
            <div class="step-num">${s.num}</div>
            <div class="step-icon">${s.icon}</div>
            <div class="step-body">
              <div class="step-name">${s.name}</div>
              <div class="step-time">⏱ ${s.time}</div>
              <div class="step-desc">${s.desc}</div>
              <div class="step-products">
                ${s.products.map(p => `<span class="step-product-tag">${p}</span>`).join("")}
              </div>
            </div>
          </div>`).join("")}
      </div>`;
  });

  const tipsGrid = document.getElementById("tips-grid");
  tipsGrid.innerHTML = TIPS.map(t => `
    <div class="tip-card">
      <div class="tip-emoji">${t.emoji}</div>
      <div class="tip-title">${t.title}</div>
      <div class="tip-text">${t.text}</div>
    </div>`).join("");
}

/* ══════════════ RENDER PROFILE (PREMIUM) ══════════════ */
function updateFavCount() {
  const el = document.getElementById("fav-count");
  if (el) el.textContent = userFavorites.length;
}

function renderProfileReviews() {
  const list = document.getElementById("profile-reviews-list");
  if (!list) return;
  list.innerHTML = `<div class="reviews-blog">` + PROFILE_MY_REVIEWS.map(r => {
    const premiumBadge = isPremium ? `<span class="review-premium-badge">✦ Premium</span>` : "";
    return `
    <article class="review-blog-item">
      <div class="review-blog-left">
        <div class="reviewer-avatar-lg" style="background:linear-gradient(135deg,var(--rose),var(--gold))">A</div>
        <div>
          <div class="reviewer-name-sm">Alexandra P.${premiumBadge}</div>
          <div class="reviewer-date-sm">${r.date}</div>
        </div>
      </div>
      <div class="review-blog-body">
        <p class="review-blog-product">📦 ${r.product}</p>
        <h3 class="review-blog-title">${r.title}</h3>
        <div class="review-blog-stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
        <p class="review-blog-text">${r.text}</p>
      </div>
    </article>`}).join("") + `</div>`;
}

function renderFavorites() {
  const grid = document.getElementById("favorites-grid");
  const empty = document.getElementById("favorites-empty");
  if (!grid) return;
  const favProducts = PRODUCTS.filter(p => userFavorites.includes(p.id));
  if (favProducts.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.classList.remove("hidden");
  } else {
    if (empty) empty.classList.add("hidden");
    grid.innerHTML = favProducts.map(p => renderProductCard(p)).join("");
    attachCardEvents(grid);
  }
}

function renderPersonalizedRoutines() {
  const grid = document.getElementById("personalized-routines-grid");
  if (!grid) return;
  grid.innerHTML = PERSONALIZED_ROUTINES.map(r => `
    <div class="personalized-card">
      <h4>${r.title}</h4>
      <p class="pc-skin">${r.skin}</p>
      <ul>${r.steps.map(s => `<li>${s}</li>`).join("")}</ul>
    </div>`).join("");
}

function renderStatsDashboard() {
  const dash = document.getElementById("stats-dashboard");
  if (!dash) return;
  dash.innerHTML = `
    <div class="stat-card"><div class="stat-card-icon">🧴</div><strong>12</strong><span>Produse testate</span></div>
    <div class="stat-card"><div class="stat-card-icon">⭐</div><strong>2</strong><span>Review-uri postate</span></div>
    <div class="stat-card"><div class="stat-card-icon">♥</div><strong>${userFavorites.length}</strong><span>Produse favorite</span></div>
    <div class="stat-card"><div class="stat-card-icon">📅</div><strong>47</strong><span>Zile rutină consecutiv</span></div>
    <div class="stat-card"><div class="stat-card-icon">🌟</div><strong>4.7</strong><span>Rating mediu dat</span></div>
    <div class="stat-card"><div class="stat-card-icon">💰</div><strong>~340 lei</strong><span>Economisiți din bad buys evitate</span></div>`;
}

/* ══════════════ PREMIUM SYSTEM ══════════════ */
function applyPremiumUI() {
  // Body class
  document.body.classList.toggle("is-premium", isPremium);

  // Header nav badge
  const navBadge = document.getElementById("nav-premium-badge");
  if (navBadge) navBadge.classList.toggle("hidden", !isPremium);

  // Profile header bg
  const ph = document.getElementById("profile-header-section");
  if (ph) ph.classList.toggle("premium-mode", isPremium);

  // Avatar ring
  const ac = document.getElementById("profile-avatar-circle");
  if (ac) ac.classList.toggle("premium-ring", isPremium);

  // Avatar badge
  const ab = document.getElementById("profile-avatar-badge");
  if (ab) ab.classList.toggle("premium-badge-active", isPremium);

  // Inline badge
  const inlineBadge = document.getElementById("profile-premium-badge");
  if (inlineBadge) inlineBadge.classList.toggle("hidden", !isPremium);

  // Free / Premium card toggle
  const freeCard = document.getElementById("free-state-card");
  const premCard = document.getElementById("premium-state-card");
  if (freeCard) freeCard.classList.toggle("hidden", isPremium);
  if (premCard) premCard.classList.toggle("hidden", !isPremium);

  // Showcase (hide when premium)
  const showcase = document.getElementById("premium-showcase");
  if (showcase) showcase.classList.toggle("hidden", isPremium);

  // Ad banners
  document.querySelectorAll(".ad-banner").forEach(b => b.classList.toggle("hidden", isPremium));

  // Favorites tab
  const favLock = document.getElementById("fav-lock");
  const statsLock = document.getElementById("stats-lock");
  if (favLock) favLock.textContent = isPremium ? "✦" : "🔒";
  if (statsLock) statsLock.textContent = isPremium ? "✦" : "🔒";

  // Gate / content toggles
  toggleGate("gate-favorites",             "content-favorites",            isPremium);
  toggleGate("gate-stats",                 "content-stats",                isPremium);
  toggleGate("gate-routines",              "content-personalized-routines", isPremium);

  // Re-render dependent sections
  renderReviewsBlog();
  renderFavorites();
  renderStatsDashboard();
  renderProfileReviews();
  updateFavCount();
}

function toggleGate(gateId, contentId, show) {
  const gate = document.getElementById(gateId);
  const content = document.getElementById(contentId);
  if (gate) gate.classList.toggle("hidden", show);
  if (content) content.classList.toggle("hidden", !show);
}

function activatePremium() {
  isPremium = true;
  localStorage.setItem("glowstory_premium", "true");
  applyPremiumUI();
  renderPersonalizedRoutines();

  // Celebratory toast sequence
  showToast("👑 Premium activat! Bine ai venit în GlowStory Premium ✨");
}

function deactivatePremium() {
  isPremium = false;
  localStorage.setItem("glowstory_premium", "false");
  applyPremiumUI();
  showToast("Premium dezactivat. Poți reveni oricând! 💛");
}

function setupPremiumButtons() {
  // All upgrade buttons
  ["upgrade-btn", "upgrade-btn-2", "upgrade-btn-fav", "upgrade-btn-stats"].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", () => {
      showUpgradeModal();
    });
  });

  // Buttons inside gates that navigate to profil
  document.querySelectorAll(".btn-premium[data-page='profil'], button.btn-premium:not([id])").forEach(btn => {
    if (!btn.id || btn.id.startsWith("upgrade")) return;
    btn.addEventListener("click", () => navigateTo("profil"));
  });

  // Downgrade
  const downBtn = document.getElementById("downgrade-btn");
  if (downBtn) downBtn.addEventListener("click", () => {
    if (confirm("Ești sigură că vrei să renunți la Premium? Vei pierde accesul la funcționalitățile exclusive.")) {
      deactivatePremium();
    }
  });
}

function showUpgradeModal() {
  // Create modal dynamically
  const existing = document.getElementById("upgrade-modal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.id = "upgrade-modal";
  modal.className = "modal-overlay";
  modal.innerHTML = `
    <div class="modal" style="max-width:480px;text-align:center;background:linear-gradient(160deg,#2c1f10,#3d2b1a)">
      <button class="modal-close" id="close-upgrade-modal" style="background:rgba(255,255,255,.1);color:white">✕</button>
      <div style="font-size:3rem;margin-bottom:12px">👑</div>
      <h3 class="modal-title" style="color:white;font-size:2rem">GlowStory Premium</h3>
      <p style="color:rgba(255,255,255,.65);font-size:.9rem;margin-bottom:24px">Unlock your glow ✨ — Acces nelimitat la toate funcționalitățile platformei.</p>
      <div style="background:rgba(255,255,255,.06);border-radius:12px;padding:20px;margin-bottom:24px;text-align:left">
        <div style="display:flex;flex-direction:column;gap:10px">
          ${["Rutine personalizate avansate","Review-uri exclusive de la experți","Salvare produse la Favorite","Experiență fără reclame","Badge ✦ Premium în review-uri","Statistici skincare personalizate"].map(f => `
          <div style="display:flex;gap:10px;align-items:center;font-size:.88rem;color:rgba(255,255,255,.8)">
            <span style="color:#c8a96e;font-weight:700">✓</span> ${f}
          </div>`).join("")}
        </div>
      </div>
      <div style="background:rgba(200,169,110,.15);border-radius:12px;padding:16px;margin-bottom:20px;border:1px solid rgba(200,169,110,.3)">
        <p style="color:#eedbb0;font-size:1.4rem;font-family:var(--font-display);margin:0"><strong>Simulat</strong> — Fără costuri reale</p>
        <p style="color:rgba(255,255,255,.4);font-size:.75rem;margin:4px 0 0">Demo pentru prezentare academică</p>
      </div>
      <button class="btn btn-premium btn-lg pulse" id="confirm-premium-btn" style="width:100%;justify-content:center">
        ✨ Activează Premium Acum
      </button>
      <p style="color:rgba(255,255,255,.3);font-size:.73rem;margin-top:12px">Nicio plată reală nu este procesată. Demonstrație academică.</p>
    </div>`;

  document.body.appendChild(modal);

  document.getElementById("close-upgrade-modal").addEventListener("click", () => modal.remove());
  modal.addEventListener("click", e => { if (e.target === modal) modal.remove(); });
  document.getElementById("confirm-premium-btn").addEventListener("click", () => {
    modal.remove();
    activatePremium();
    navigateTo("profil");
  });
}

/* ══════════════ GLOBAL SEARCH ══════════════ */
function setupGlobalSearch() {
  const input = document.getElementById("global-search");
  input.addEventListener("keydown", e => {
    if (e.key === "Enter" && input.value.trim()) {
      productSearchQuery = input.value.trim();
      navigateTo("products");
      document.getElementById("products-search").value = productSearchQuery;
      renderProductsPage();
      input.value = "";
    }
  });
}

/* ══════════════ PRODUCTS PAGE FILTERS ══════════════ */
function setupProductFilters() {
  document.getElementById("category-filter").addEventListener("click", e => {
    if (!e.target.classList.contains("pill")) return;
    document.querySelectorAll("#category-filter .pill").forEach(p => p.classList.remove("active"));
    e.target.classList.add("active");
    activeProductCat = e.target.dataset.cat;
    renderProductsPage();
  });

  document.getElementById("rating-filter-products").addEventListener("click", e => {
    if (!e.target.classList.contains("pill")) return;
    document.querySelectorAll("#rating-filter-products .pill").forEach(p => p.classList.remove("active"));
    e.target.classList.add("active");
    activeProductMinRating = parseFloat(e.target.dataset.min);
    renderProductsPage();
  });

  document.getElementById("products-search").addEventListener("input", e => {
    productSearchQuery = e.target.value;
    renderProductsPage();
  });
}

/* ══════════════ REVIEWS PAGE FILTERS ══════════════ */
function setupReviewFilters() {
  document.getElementById("rating-filter-reviews").addEventListener("click", e => {
    if (!e.target.classList.contains("pill")) return;
    document.querySelectorAll("#rating-filter-reviews .pill").forEach(p => p.classList.remove("active"));
    e.target.classList.add("active");
    activeReviewMinRating = parseInt(e.target.dataset.min);
    renderReviewsBlog();
  });
}

/* ══════════════ ADD REVIEW MODAL ══════════════ */
function setupReviewModal() {
  const modal = document.getElementById("review-modal");
  const openBtn = document.getElementById("open-review-form-btn");
  const closeBtn = document.getElementById("close-review-modal");
  const submitBtn = document.getElementById("submit-review-btn");
  const starPicker = document.getElementById("star-picker");

  const openModal = () => {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    reviewRatingSelected = 0;
    document.querySelectorAll(".star-pick").forEach(s => s.classList.remove("active"));
    document.getElementById("r-title").value = "";
    document.getElementById("r-product").value = "";
    document.getElementById("r-text").value = "";
    document.getElementById("r-rating").value = "0";
  };
  const closeModal = () => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

  // Star picker
  starPicker.addEventListener("mouseover", e => {
    if (!e.target.classList.contains("star-pick")) return;
    const val = parseInt(e.target.dataset.val);
    document.querySelectorAll(".star-pick").forEach(s => {
      s.classList.toggle("active", parseInt(s.dataset.val) <= val);
    });
  });
  starPicker.addEventListener("mouseleave", () => {
    document.querySelectorAll(".star-pick").forEach(s => {
      s.classList.toggle("active", parseInt(s.dataset.val) <= reviewRatingSelected);
    });
  });
  starPicker.addEventListener("click", e => {
    if (!e.target.classList.contains("star-pick")) return;
    reviewRatingSelected = parseInt(e.target.dataset.val);
    document.getElementById("r-rating").value = reviewRatingSelected;
  });

  // Submit
  submitBtn.addEventListener("click", () => {
    const title = document.getElementById("r-title").value.trim();
    const product = document.getElementById("r-product").value.trim();
    const rating = parseInt(document.getElementById("r-rating").value);
    const text = document.getElementById("r-text").value.trim();

    if (!title || !product || !rating || !text) {
      showToast("⚠️ Completează toate câmpurile și alege un rating!"); return;
    }

    const newReview = {
      id: Date.now(), user: "Tu", avatar: "T",
      rating, product, title, text,
      date: new Date().toLocaleDateString("ro-RO", { day:"numeric", month:"short", year:"numeric" }),
      isNew: true, isPremium: false, isPremiumUser: isPremium
    };
    userReviews.unshift(newReview);
    closeModal();
    renderReviewsBlog();
    showToast("✦ Review-ul tău a fost adăugat! Mulțumim!");
  });
}

/* ══════════════ ROUTINES TABS ══════════════ */
function setupRoutineTabs() {
  document.querySelectorAll(".routine-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const routine = tab.dataset.routine;

      // Premium gate check for personalized
      if (routine === "personalized" && !isPremium) {
        showToast("🔒 Rutinele Personalizate sunt disponibile doar Premium!");
        setTimeout(() => navigateTo("profil"), 1000);
        return;
      }

      document.querySelectorAll(".routine-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".routine-panel").forEach(p => { p.classList.remove("active"); p.classList.add("hidden"); });
      tab.classList.add("active");
      const panel = document.getElementById(`routine-${routine}`);
      if (panel) { panel.classList.remove("hidden"); panel.classList.add("active"); }
    });
  });
}

/* ══════════════ PROFILE TABS ══════════════ */
function setupProfileTabs() {
  document.querySelectorAll(".ptab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".ptab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".ptab-content").forEach(c => { c.classList.remove("active"); c.classList.add("hidden"); });
      tab.classList.add("active");
      const content = document.getElementById(tab.dataset.tab);
      if (content) { content.classList.remove("hidden"); content.classList.add("active"); }
    });
  });
}

/* ══════════════ NAVIGATION EVENTS ══════════════ */
function setupNavigation() {
  document.querySelectorAll("[data-page]").forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      const page = el.dataset.page;
      if (!page) return;
      navigateTo(page);
    });
  });

  document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("main-nav").classList.toggle("open");
  });

  window.addEventListener("scroll", () => {
    document.getElementById("site-header").classList.toggle("scrolled", window.scrollY > 20);
  });

  document.querySelectorAll(".site-footer [data-page]").forEach(el => {
    el.addEventListener("click", e => { e.preventDefault(); navigateTo(el.dataset.page); });
  });
}

/* ══════════════ INIT ══════════════ */
function init() {
  renderHomeProducts();
  renderProductsPage();
  renderReviewsBlog();
  renderRoutines();
  renderProfileReviews();
  renderPersonalizedRoutines();
  renderFavorites();
  renderStatsDashboard();
  updateFavCount();

  setupNavigation();
  setupGlobalSearch();
  setupProductFilters();
  setupReviewFilters();
  setupReviewModal();
  setupRoutineTabs();
  setupProfileTabs();
  setupFAQ();
  setupContact();
  setupPremiumButtons();

  // Apply premium state from localStorage
  applyPremiumUI();

  // Second "adaugă review" button in blog
  const btn2 = document.getElementById("open-review-form-btn-2");
  if (btn2) btn2.addEventListener("click", () => document.getElementById("open-review-form-btn").click());

  // Newsletter
  document.querySelector(".newsletter-form .btn-primary").addEventListener("click", () => {
    const inp = document.querySelector(".newsletter-form input");
    if (inp.value.includes("@")) {
      showToast("✦ Subscris cu succes! Bine ai venit în comunitate!");
      inp.value = "";
    } else {
      showToast("⚠️ Introdu o adresă de email validă.");
    }
  });
}

document.addEventListener("DOMContentLoaded", init);
