// 01. PRELOADER
function hidePreloader() {
  const preloader = document.getElementById("preloader");
  if (preloader) preloader.classList.add("hide");
}
if (document.readyState === "complete") {
  hidePreloader();
} else {
  window.addEventListener("load", hidePreloader);
}
setTimeout(hidePreloader, 1500);

// 02. NAVBAR & MOBILE MENU
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navBackdrop = document.getElementById("navBackdrop");

window.addEventListener("scroll", () => {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.classList.remove("active");
  navLinks.classList.remove("open");
  if (navBackdrop) navBackdrop.classList.remove("show");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    if (navBackdrop) navBackdrop.classList.toggle("show", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

if (navBackdrop) {
  navBackdrop.addEventListener("click", closeMenu);
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 720) closeMenu();
});

// 03. MENU DATA (51 ITEMS — WITH POSTERS, PRICES & DIETARY TAGS)
const FALLBACK_POSTER = "images/hero-fallback.jpg";

const menuData = [
  { id: 1, category: "starters", label: "Starters", title: "Grilled Shrimp & Avocado Crostini", price: 19, tags: ["Signature", "Shellfish"], desc: "Crisp toasted baguette slices topped with creamy lemon-avocado mash and smoky grilled shrimp.", ingredients: "Baguette, avocado, lime juice, grilled shrimp, olive oil, fresh parsley." },
  { id: 2, category: "starters", label: "Starters", title: "Spinach, Feta & Sun-Dried Tomato Tartlets", price: 16, tags: ["Vegetarian"], desc: "Golden baked savoury tartlets balancing salty feta cheese with sweet sun-dried tomatoes.", ingredients: "Pastry shell, spinach, feta cheese, sun-dried tomatoes, Mediterranean herbs." },
  { id: 3, category: "starters", label: "Starters", title: "Mediterranean Tasting Platter", price: 28, tags: ["Signature", "Sharing"], desc: "A refined sharing platter blending fresh, smoky and tangy Mediterranean bite-sized starters.", ingredients: "Caprese skewers, smoked salmon cucumber bites, herb cheese, cured meat & olive rolls, tomato bruschetta." },
  { id: 4, category: "starters", label: "Starters", title: "Smoked Salmon & Dill Blinis", price: 18, tags: ["Seafood"], desc: "Warm mini blinis layered with light herb cream cheese, crisp cucumber and aromatic smoked salmon.", ingredients: "Mini blinis, cream cheese, cucumber slices, smoked salmon, fresh dill." },
  { id: 5, category: "starters", label: "Starters", title: "Stracciatella & Heirloom Tomato Bruschetta", price: 17, tags: ["Vegetarian"], desc: "Classic toasted bread topped with colourful marinated tomatoes and basil over a creamy cheese base.", ingredients: "Toasted bread, stracciatella cheese, red & yellow cherry tomatoes, basil, balsamic glaze." },
  { id: 6, category: "starters", label: "Starters", title: "Crispy Beef & Guacamole Cups", price: 18, tags: ["Chef Pick"], desc: "Crisp tortilla cups filled with spiced beef, contrasting with cool guacamole and sour cream.", ingredients: "Tortilla cups, seasoned beef, guacamole, sour cream, shredded cheese, tomatoes, cilantro." },
  { id: 7, category: "starters", label: "Starters", title: "Mozzarella Sticks & Marinara Sauce", price: 14, tags: ["Vegetarian"], desc: "Golden breaded mozzarella sticks with a melted centre, served with rich herb-infused tomato sauce.", ingredients: "Mozzarella cheese, seasoned breadcrumbs, tomato & garlic marinara sauce, parsley." },

  { id: 8, category: "salads", label: "Salads", title: "Warm Shrimp & Hazelnut Salad", price: 22, tags: ["GF", "Nuts", "Shellfish"], desc: "Refreshing leafy salad balancing roasted hazelnut crunch, spiced shrimp and balsamic reduction.", ingredients: "Curly lettuce, grilled shrimp, cucumber, tomatoes, crushed hazelnuts, balsamic glaze." },
  { id: 9, category: "salads", label: "Salads", title: "Avocado, Feta & Citrus Greens", price: 18, tags: ["Vegetarian", "GF"], desc: "Light and vibrant mix of sweet cherry tomatoes, creamy avocado slices and bright herb vinaigrette.", ingredients: "Arugula, baby spinach, avocado, colourful cherry tomatoes, feta cubes, olive oil vinaigrette." },
  { id: 10, category: "salads", label: "Salads", title: "Modern Greek Salad with Avocado", price: 19, tags: ["Vegetarian", "GF", "Nuts"], desc: "A rich Mediterranean take on the classic Greek salad with creamy avocado and roasted pine nuts.", ingredients: "Cucumber, cherry tomatoes, red onion, Kalamata olives, avocado, feta, pine nuts, oregano." },
  { id: 11, category: "salads", label: "Salads", title: "Cucumber, Arugula & Mozzarella Mille-Feuille", price: 17, tags: ["Vegetarian"], desc: "Architectural presentation layering cool cucumber, peppery arugula and crisp herb toast.", ingredients: "Cucumber ribbons, arugula, mini mozzarella balls, cherry tomatoes, toasted bread, balsamic." },

  { id: 12, category: "soups", label: "Soups", title: "Roasted Tomato & Thyme Velouté", price: 14, tags: ["Vegetarian"], desc: "Velvety roasted tomato soup finished with a swirl of cream, thyme and garlic-cheese toast.", ingredients: "Roasted tomatoes, cooking cream, fresh thyme, cracked black pepper, cheesy garlic bread." },
  { id: 13, category: "soups", label: "Soups", title: "Green Herb & Zucchini Cream Soup", price: 13, tags: ["Vegetarian", "GF"], desc: "Smooth and vibrant green soup balancing velvety cream with fresh chopped garden herbs.", ingredients: "Pureed green vegetables, cream swirl, fresh parsley & herbs, toasted seeds." },
  { id: 14, category: "soups", label: "Soups", title: "Golden Chicken, Lemon & Dill Broth", price: 15, tags: ["GF"], desc: "Comforting golden chicken broth brightened with fresh dill and a crisp hint of lemon.", ingredients: "Shredded chicken, diced carrots, spiced broth, fresh dill, lemon slices." },
  { id: 15, category: "soups", label: "Soups", title: "Garden Vegetable Minestrone", price: 13, tags: ["Vegan", "GF"], desc: "Hearty Mediterranean vegetable soup bringing together sweet corn, carrots and leafy greens.", ingredients: "Carrots, potatoes, corn, peas, tomatoes, celery, spinach, parsley, vegetable broth." },
  { id: 16, category: "soups", label: "Soups", title: "Wild Mushroom & Thyme Velouté", price: 16, tags: ["Vegetarian", "GF"], desc: "Deep, earthy mushroom cream soup garnished with sautéed mushroom slices and thyme leaves.", ingredients: "Mixed mushrooms, rich cream, garlic, sautéed mushroom topping, fresh thyme." },

  { id: 17, category: "mains", label: "Main Courses", title: "Roasted Medallions with Caper Herb Sauce", price: 38, tags: ["GF"], desc: "Carefully roasted medallions paired with creamy herb-caper sauce and golden roasted baby potatoes.", ingredients: "Roasted meat medallions, cream & caper herb sauce, baby potatoes, rosemary, thyme." },
  { id: 18, category: "mains", label: "Main Courses", title: "Grilled Lamb Chops & Charred Vegetables", price: 46, tags: ["Signature", "GF"], desc: "Grilled lamb chops with a glossy jus glaze served alongside charred seasonal vegetables.", ingredients: "Grilled lamb chops, reduced jus glaze, peppers, zucchini, roasted tomatoes, fresh herbs." },
  { id: 19, category: "mains", label: "Main Courses", title: "Glazed Chicken Quarter on Golden Purée", price: 29, tags: ["GF"], desc: "Caramelised roasted chicken quarter over silky golden purée with baby carrots and red onion.", ingredients: "Glazed chicken quarter, pumpkin/carrot purée, baby carrots, roasted red onion, rosemary." },
  { id: 20, category: "mains", label: "Main Courses", title: "Surf & Turf Ribeye with Scallops", price: 58, tags: ["Signature", "Shellfish"], desc: "Grilled beef steak crowned with scallops and shrimp in herb cream sauce with asparagus and mash.", ingredients: "Beef steak, scallops, shrimp, garlic-herb cream sauce, grilled asparagus, mashed potatoes." },
  { id: 21, category: "mains", label: "Main Courses", title: "Stuffed Chicken Roulade & Creamy Polenta", price: 32, tags: ["Chef Pick"], desc: "Stuffed chicken roulade served over creamy golden polenta with rich spiced jus and microgreens.", ingredients: "Chicken roulade, vegetable & herb stuffing, polenta purée, savoury jus, microgreens." },
  { id: 22, category: "mains", label: "Main Courses", title: "Glazed Beef Fillet, Asparagus & Duchess Potatoes", price: 49, tags: ["Signature"], desc: "Tender glazed beef cut paired with golden duchesse potatoes and wrapped green asparagus.", ingredients: "Beef fillet, demi-glace sauce, duchesse potatoes, green asparagus, chopped scallions." },
  { id: 23, category: "mains", label: "Main Courses", title: "Pan-Seared Chicken Supreme & Mushroom Sauce", price: 30, tags: ["GF"], desc: "Pan-seared chicken breast smothered in velvety mushroom sauce beside buttery mashed potatoes.", ingredients: "Chicken breast, brown mushrooms, cream & black pepper sauce, buttered mash, thyme." },

  { id: 24, category: "seafood", label: "Seafood", title: "Lemon Butter Lobster Tail Skewers", price: 54, tags: ["Signature", "GF", "Shellfish"], desc: "Flame-grilled lobster tail skewers brushed with garlic-herb butter and served with fresh lemon.", ingredients: "Lobster tails, melted butter, garlic, chopped parsley, lemon wedges, black pepper." },
  { id: 25, category: "seafood", label: "Seafood", title: "Pan-Seared Salmon & Jumbo Prawns", price: 39, tags: ["GF", "Shellfish"], desc: "Golden herb-crusted salmon fillet paired with spiced shrimp, steamed rice and citrus butter sauce.", ingredients: "Salmon fillet, shrimp, steamed white rice, lemon-herb butter sauce, parsley." },
  { id: 26, category: "seafood", label: "Seafood", title: "Crispy Shrimp & Spiced Dipping Sauce", price: 28, tags: ["Spicy", "Shellfish"], desc: "Crispy golden crusted shrimp arranged around a spiced creamy dipping sauce with fresh lime.", ingredients: "Crispy breaded shrimp, creamy spiced dip, lime wedges, fresh herbs." },
  { id: 27, category: "seafood", label: "Seafood", title: "Whole Garlic Butter & Herb Crab", price: 48, tags: ["GF", "Shellfish"], desc: "Whole crab slowly infused with garlic butter, sea herbs and fresh lemon zest.", ingredients: "Whole crab, garlic butter, parsley, dill, lemon slices, coastal spices." },
  { id: 28, category: "seafood", label: "Seafood", title: "Seared Salmon on Spinach & Mushrooms", price: 36, tags: ["GF"], desc: "Crisp-skinned salmon over sautéed spinach and mushrooms finished with velvety herb cream sauce.", ingredients: "Salmon fillet, brown mushrooms, spinach leaves, herb cream sauce, black pepper." },
  { id: 29, category: "seafood", label: "Seafood", title: "Roasted Scallops in the Shell", price: 34, tags: ["Chef Pick", "Shellfish"], desc: "Tender scallops roasted in their shell with seasoned crumbs, garlic butter and citrus wedges.", ingredients: "Scallops in shell, garlic-herb butter, spiced breadcrumbs, lemon & lime wedges, parsley." },
  { id: 30, category: "seafood", label: "Seafood", title: "Grand Grilled Seafood Platter", price: 68, tags: ["Signature", "Sharing", "Shellfish"], desc: "A generous Mediterranean sharing platter of whole grilled fish, prawns, calamari, octopus and sardines.", ingredients: "Whole grilled fish, king prawns, calamari, octopus, sardines, lettuce, grated carrot, lemon." },

  { id: 31, category: "pasta", label: "Pasta & Risotto", title: "Fusilli with Meatballs, Zucchini & Roasted Tomatoes", price: 25, tags: ["Chef Pick"], desc: "Hearty fusilli in warm tomato sauce with browned meatballs, tender zucchini and roasted tomatoes.", ingredients: "Fusilli pasta, seasoned meatballs, cherry tomatoes, zucchini, tomato sauce, fresh basil." },
  { id: 32, category: "pasta", label: "Pasta & Risotto", title: "Creamy Penne Carbonara", price: 24, tags: ["Classic"], desc: "Penne pasta folded in silky cheese cream sauce with crispy smoked beef bits and cracked pepper.", ingredients: "Penne pasta, cream & cheese sauce, crispy smoked beef bits, black pepper, parsley." },
  { id: 33, category: "pasta", label: "Pasta & Risotto", title: "Garlic Butter Chilli Shrimp Spaghetti", price: 29, tags: ["Spicy", "Shellfish"], desc: "Delicate spaghetti twirled in garlic butter cream topped with spiced shrimp and chilli flakes.", ingredients: "Spaghetti, spiced shrimp, garlic butter cream sauce, red chilli flakes, dried herbs." },
  { id: 34, category: "pasta", label: "Pasta & Risotto", title: "Sun-Dried Tomato & Parmesan Spaghetti", price: 22, tags: ["Vegetarian"], desc: "Concentrated Mediterranean flavours combining sun-dried tomatoes, grated parmesan and fresh basil.", ingredients: "Spaghetti, sun-dried tomatoes, grated parmesan, olive oil, fresh basil." },
  { id: 35, category: "pasta", label: "Pasta & Risotto", title: "Fusion Dumpling & Vegetable Ramen", price: 24, tags: ["Vegetarian"], desc: "Warm noodle bowl in spiced broth featuring tender dumplings, shiitake mushrooms and bok choy.", ingredients: "Noodles, dumplings, shiitake mushrooms, bok choy, scallions, sesame seeds, spiced broth." },
  { id: 36, category: "pasta", label: "Pasta & Risotto", title: "Spicy Grilled Chicken & Soft Egg Ramen", price: 26, tags: ["Spicy"], desc: "Rich spicy red-broth noodles topped with glazed grilled chicken, soft-boiled egg and mushrooms.", ingredients: "Ramen noodles, grilled chicken, soft-boiled egg, mushrooms, red chilli, scallions, sesame." },
  { id: 37, category: "pasta", label: "Pasta & Risotto", title: "Creamy Tortellini with Smoked Beef & Parmesan", price: 27, tags: ["Signature"], desc: "Stuffed tortellini enveloped in velvety cream sauce with crispy bites, parmesan and black pepper.", ingredients: "Stuffed tortellini, cream sauce, crispy smoked beef bits, parmesan, black pepper, parsley." },

  { id: 38, category: "desserts", label: "Desserts", title: "Vanilla Panna Cotta & Red Berries", price: 14, tags: ["GF", "Vegetarian"], desc: "Silky Italian vanilla panna cotta crowned with fresh berries and tangy red-fruit coulis.", ingredients: "Cream, natural vanilla, strawberries, raspberries, blueberries, red-fruit coulis." },
  { id: 39, category: "desserts", label: "Desserts", title: "Royal Brownie, Ice Cream & Caramel Sundae", price: 15, tags: ["Vegetarian"], desc: "Indulgent layered glass of chocolate and vanilla ice cream, brownie chunks, whipped cream and caramel.", ingredients: "Chocolate & vanilla ice cream, brownie bites, whipped cream, chocolate & caramel sauce, wafer." },
  { id: 40, category: "desserts", label: "Desserts", title: "Classic Mascarpone & Cocoa Tiramisu", price: 15, tags: ["Signature", "Vegetarian"], desc: "Authentic Italian tiramisu layering espresso-soaked sponge biscuits with velvety mascarpone and cocoa.", ingredients: "Savoiardi biscuits, mascarpone cheese, espresso, thin chocolate layer, cocoa powder." },
  { id: 41, category: "desserts", label: "Desserts", title: "Traditional Vanilla Crème Caramel", price: 13, tags: ["GF", "Vegetarian"], desc: "Delicate baked custard glazed with glossy amber caramel for a smooth, balanced finish.", ingredients: "Milk, eggs, caramelised sugar, natural vanilla." },
  { id: 42, category: "desserts", label: "Desserts", title: "Caramelized Bananas & Pecans", price: 14, tags: ["Nuts", "Vegetarian"], desc: "Warm butter-caramelised banana slices paired with toasted pecans and cold vanilla ice cream.", ingredients: "Fresh bananas, warm caramel sauce, pecans, vanilla ice cream." },
  { id: 43, category: "desserts", label: "Desserts", title: "Grilled Pineapple, Caramel & Vanilla Ice Cream", price: 13, tags: ["GF", "Vegetarian"], desc: "Flame-grilled pineapple rings highlighting natural sweetness beside vanilla ice cream and caramel.", ingredients: "Grilled pineapple, golden caramel sauce, vanilla ice cream, fresh mint." },
  { id: 44, category: "desserts", label: "Desserts", title: "Belgian Waffle with Red Berries", price: 14, tags: ["Vegetarian"], desc: "Crisp-edged, tender Belgian waffle topped with fresh berries and a light dusting of icing sugar.", ingredients: "Belgian waffle batter, strawberries, raspberries, blueberries, powdered sugar." },

  { id: 45, category: "drinks", label: "Drinks", title: "Classic Virgin Mojito", price: 11, tags: ["Zero-Proof", "Vegan"], desc: "Crisp and refreshing mocktail uniting fresh lime acidity, muddled mint and sparkling soda over ice.", ingredients: "Fresh lime, mint leaves, crushed ice, sparkling water, simple syrup." },
  { id: 46, category: "drinks", label: "Drinks", title: "Strawberry & Banana Smoothie", price: 10, tags: ["Vegetarian"], desc: "Creamy, naturally sweet fruit smoothie balancing ripe banana smoothness with bright strawberry.", ingredients: "Fresh strawberries, ripe banana, chilled milk or yogurt, ice." },
  { id: 47, category: "drinks", label: "Drinks", title: "Spiced Cinnamon Hot Chocolate", price: 9, tags: ["Vegetarian"], desc: "Velvety hot chocolate crowned with whipped cream, warm cinnamon dusting and a cinnamon stick.", ingredients: "Dark chocolate, hot milk, whipped cream, ground cinnamon, cinnamon stick." },
  { id: 48, category: "drinks", label: "Drinks", title: "Sparkling Berry Lemonade", price: 11, tags: ["Zero-Proof", "Vegan"], desc: "Layered sparkling lemonade blending tart lemon juice with sweet strawberries, blackberries and mint.", ingredients: "Fresh lemon juice, sparkling water, strawberries, blackberries, ice, fresh mint." },
  { id: 49, category: "drinks", label: "Drinks", title: "Chilled Iced Latte", price: 8, tags: ["Vegetarian"], desc: "Chilled espresso marbled into cold milk over crystal ice for a smooth, energising refreshment.", ingredients: "Freshly brewed espresso, cold milk, ice cubes." },
  { id: 50, category: "drinks", label: "Drinks", title: "Signature Citrus & Mint Mocktail", price: 12, tags: ["Signature", "Zero-Proof", "Vegan"], desc: "Elegant citrus-forward mocktail garnished with a fresh orange slice and aromatic mint leaves.", ingredients: "Citrus & red fruit juice blend, orange slice, fresh mint." },
  { id: 51, category: "drinks", label: "Drinks", title: "Vanilla-Caramel & Chocolate Milkshakes", price: 12, tags: ["Vegetarian"], desc: "Classic thick milkshakes offered in vanilla-caramel or rich chocolate, topped with cream and a cherry.", ingredients: "Vanilla or chocolate ice cream, milk, caramel & chocolate drizzle, whipped cream, cherry." }
];

// 04. LAZY MENU RENDERING & SMART VIDEO POOL (NO EMPTY PLATES, NO LEAKS)
const menuGrid = document.getElementById("menuGrid");
const menuSection = document.getElementById("menuSection");
const menuCountEl = document.getElementById("menuCount");
const filterBtns = document.querySelectorAll(".filter-btn");

const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveDataEnabled = Boolean(navigator.connection && navigator.connection.saveData);
const allowMotionVideos = !prefersReducedMotion && !saveDataEnabled;

let menuBuilt = false;
let menuCardObserver = null;
const visibleCards = new Set();
const activeVideos = new Set();

function getMaxActiveVideos() {
  return window.innerWidth > 720 ? 3 : 1;
}

function getTagClass(tag) {
  const t = tag.toLowerCase();
  if (t === "signature" || t === "chef pick") return "dish-tag tag-signature";
  if (t === "vegetarian" || t === "vegan") return "dish-tag tag-veg";
  if (t === "spicy") return "dish-tag tag-spicy";
  return "dish-tag";
}

function stopCardVideo(card) {
  const video = card.querySelector("video.dish-video");
  const badge = card.querySelector(".dish-motion-indicator");
  if (badge) badge.classList.remove("is-live");
  if (!video) return;
  video.classList.remove("is-playing");
  video.pause();
  activeVideos.delete(card);
}

function startCardVideo(card) {
  if (!allowMotionVideos || card.classList.contains("is-hidden") || isDishModalOpen()) return;
  const pageMenu = document.getElementById("page-menu");
  if (!pageMenu || !pageMenu.classList.contains("active")) return;

  const src = card.dataset.video;
  if (!src) return;

  const max = getMaxActiveVideos();
  if (!activeVideos.has(card) && activeVideos.size >= max) {
    const oldest = activeVideos.values().next().value;
    if (oldest) stopCardVideo(oldest);
  }

  let video = card.querySelector("video.dish-video");
  const photo = card.querySelector(".dish-photo");
  const badge = card.querySelector(".dish-motion-indicator");

  if (!video && photo) {
    video = document.createElement("video");
    video.className = "dish-video";
    video.src = src;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.preload = "none";

    video.addEventListener("playing", () => {
      if (activeVideos.has(card)) {
        video.classList.add("is-playing");
        if (badge) badge.classList.add("is-live");
      }
    });

    video.addEventListener("error", () => {
      activeVideos.delete(card);
      video.remove();
      if (badge) badge.remove();
    }, { once: true });

    photo.appendChild(video);
  }

  if (video) {
    activeVideos.add(card);
    video.play().catch(() => {
      activeVideos.delete(card);
    });
  }
}

function stopAllMenuVideos() {
  Array.from(activeVideos).forEach(stopCardVideo);
  visibleCards.clear();
}

function setupMenuObserver() {
  if (!allowMotionVideos || !("IntersectionObserver" in window)) return;
  if (menuCardObserver) menuCardObserver.disconnect();

  menuCardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const card = entry.target;
      if (card.classList.contains("is-hidden")) {
        visibleCards.delete(card);
        stopCardVideo(card);
        return;
      }
      if (entry.isIntersecting) {
        visibleCards.add(card);
        if (activeVideos.size < getMaxActiveVideos()) {
          startCardVideo(card);
        }
      } else {
        visibleCards.delete(card);
        stopCardVideo(card);
        // Backfill another visible card if capacity opened up
        for (const candidate of visibleCards) {
          if (activeVideos.size >= getMaxActiveVideos()) break;
          if (!activeVideos.has(candidate) && !candidate.classList.contains("is-hidden")) {
            startCardVideo(candidate);
          }
        }
      }
    });
  }, { threshold: 0.45 });

  menuGrid.querySelectorAll(".dish-card").forEach((card) => {
    menuCardObserver.observe(card);
  });
}

function buildMenuOnce() {
  if (menuBuilt || !menuGrid) return;
  menuBuilt = true;

  menuGrid.innerHTML = menuData.map((item) => {
    const poster = `images/posters/${item.id}.webp`;
    const video = `videos/${item.id}.mp4`;
    const tagsHtml = (item.tags || [])
      .map((tag) => `<span class="${getTagClass(tag)}">${tag}</span>`)
      .join("");

    return `
      <article class="dish-card" data-dish-id="${item.id}" data-category="${item.category}" data-video="${video}" tabindex="0" role="button" aria-label="View details for ${item.title}">
        <div class="dish-photo">
          <img class="dish-poster" src="${poster}" alt="${item.title}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${FALLBACK_POSTER}'">
          <span class="dish-badge">${item.label}</span>
          ${allowMotionVideos ? `<span class="dish-motion-indicator" aria-hidden="true">▶ Motion</span>` : ""}
        </div>
        <div class="dish-body">
          <div class="dish-header">
            <h3>${item.title}</h3>
            <span class="dish-price">$${item.price}</span>
          </div>
          ${tagsHtml ? `<div class="dish-tags">${tagsHtml}</div>` : ""}
          <p class="dish-desc">${item.desc}</p>
          <div class="dish-card-footer">
            <p class="dish-ingredients"><strong>Ingredients:</strong> ${item.ingredients}</p>
            <span class="dish-quickview-cue" aria-hidden="true">Quick view <span>→</span></span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Prioritize desktop hover motion and open Quick-View modal on click/Enter/Space
  menuGrid.querySelectorAll(".dish-card").forEach((card) => {
    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") startCardVideo(card);
    });
    card.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse" && !visibleCards.has(card)) {
        stopCardVideo(card);
      }
    });
    card.addEventListener("click", () => {
      openDishModal(Number(card.dataset.dishId), card);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDishModal(Number(card.dataset.dishId), card);
      }
    });
  });

  setupMenuObserver();
}

// 04b. DISH QUICK-VIEW MODAL & ALLERGEN NOTES
const dishModal = document.getElementById("dishModal");
const dishModalBackdrop = document.getElementById("dishModalBackdrop");
const dishModalClose = document.getElementById("dishModalClose");
const dishModalPoster = document.getElementById("dishModalPoster");
const dishModalVideo = document.getElementById("dishModalVideo");
const dishModalCategory = document.getElementById("dishModalCategory");
const dishModalIndex = document.getElementById("dishModalIndex");
const dishModalTitle = document.getElementById("dishModalTitle");
const dishModalPrice = document.getElementById("dishModalPrice");
const dishModalTags = document.getElementById("dishModalTags");
const dishModalDesc = document.getElementById("dishModalDesc");
const dishModalIngredients = document.getElementById("dishModalIngredients");
const dishModalAllergens = document.getElementById("dishModalAllergens");
const dishModalPrev = document.getElementById("dishModalPrev");
const dishModalNext = document.getElementById("dishModalNext");
const dishModalReserve = document.getElementById("dishModalReserve");

let currentModalList = [];
let currentModalPos = 0;
let lastModalTrigger = null;

function isDishModalOpen() {
  return Boolean(dishModal && !dishModal.hidden);
}

function deriveAllergenNote(item) {
  const text = `${item.title} ${item.ingredients}`.toLowerCase();
  const tags = (item.tags || []).map((t) => t.toLowerCase());
  const allergens = [];

  if (tags.includes("shellfish") || /\b(shrimp|prawns|lobster|crab|scallops|calamari|octopus)\b/.test(text)) {
    allergens.push("Shellfish");
  }
  if (/\b(salmon|fish|sardines)\b/.test(text)) {
    allergens.push("Fish");
  }
  if (tags.includes("nuts") || /\b(hazelnuts|pine nuts|pecans|walnuts|almonds)\b/.test(text)) {
    allergens.push("Tree Nuts");
  }
  if (/\b(cheese|feta|mozzarella|parmesan|mascarpone|stracciatella|cream|butter|milk|yogurt|ice cream)\b/.test(text)) {
    allergens.push("Dairy");
  }
  if (!tags.includes("gf") && /\b(baguette|bread|pastry|blinis|tortilla|breadcrumbs|pasta|fusilli|penne|spaghetti|noodles|ramen|tortellini|dumplings|waffle|biscuits|brownie|wafer|crostini|bruschetta)\b/.test(text)) {
    allergens.push("Gluten / Wheat");
  }
  if (/\b(egg|eggs)\b/.test(text)) {
    allergens.push("Egg");
  }
  if (/\b(sesame)\b/.test(text)) {
    allergens.push("Sesame");
  }

  if (!allergens.length) {
    return "No major common allergens listed in sample ingredients. Please confirm severe allergies with your server.";
  }
  return `Contains: ${allergens.join(", ")}. Please confirm severe allergies with your server (demo data).`;
}

function renderDishModalContent(item) {
  if (!dishModal || !item) return;

  const poster = `images/posters/${item.id}.webp`;
  if (dishModalPoster) {
    dishModalPoster.src = poster;
    dishModalPoster.alt = item.title;
    dishModalPoster.onerror = () => {
      dishModalPoster.onerror = null;
      dishModalPoster.src = FALLBACK_POSTER;
    };
  }
  if (dishModalVideo) {
    dishModalVideo.classList.remove("is-playing");
    dishModalVideo.pause();
    if (allowMotionVideos) {
      dishModalVideo.src = `videos/${item.id}.mp4`;
      dishModalVideo.onplaying = () => {
        if (isDishModalOpen()) dishModalVideo.classList.add("is-playing");
      };
      dishModalVideo.play().catch(() => {});
    } else {
      dishModalVideo.removeAttribute("src");
    }
  }

  if (dishModalCategory) dishModalCategory.textContent = item.label;
  if (dishModalIndex) dishModalIndex.textContent = `${currentModalPos + 1} / ${currentModalList.length}`;
  if (dishModalTitle) dishModalTitle.textContent = item.title;
  if (dishModalPrice) dishModalPrice.textContent = `$${item.price}`;
  if (dishModalTags) {
    dishModalTags.innerHTML = (item.tags || [])
      .map((tag) => `<span class="${getTagClass(tag)}">${tag}</span>`)
      .join("");
  }
  if (dishModalDesc) dishModalDesc.textContent = item.desc;
  if (dishModalIngredients) dishModalIngredients.textContent = item.ingredients;
  if (dishModalAllergens) dishModalAllergens.textContent = deriveAllergenNote(item);

  const showNav = currentModalList.length > 1;
  if (dishModalPrev) dishModalPrev.disabled = !showNav;
  if (dishModalNext) dishModalNext.disabled = !showNav;
}

function openDishModal(dishId, triggerEl = null) {
  if (!dishModal) return;
  const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
  currentModalList = activeFilter === "all"
    ? menuData
    : menuData.filter((d) => d.category === activeFilter);

  currentModalPos = currentModalList.findIndex((d) => d.id === dishId);
  if (currentModalPos === -1) {
    currentModalList = menuData;
    currentModalPos = menuData.findIndex((d) => d.id === dishId);
  }
  if (currentModalPos === -1) return;

  lastModalTrigger = triggerEl || document.activeElement;
  stopAllMenuVideos();
  dishModal.hidden = false;
  document.body.classList.add("modal-open");
  renderDishModalContent(currentModalList[currentModalPos]);

  if (dishModalClose) dishModalClose.focus();
}

function closeDishModal() {
  if (!dishModal || dishModal.hidden) return;
  dishModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (dishModalVideo) {
    dishModalVideo.classList.remove("is-playing");
    dishModalVideo.pause();
    dishModalVideo.removeAttribute("src");
    dishModalVideo.load();
  }
  if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

function stepDishModal(delta) {
  if (!isDishModalOpen() || currentModalList.length < 2) return;
  currentModalPos = (currentModalPos + delta + currentModalList.length) % currentModalList.length;
  renderDishModalContent(currentModalList[currentModalPos]);
}

if (dishModalBackdrop) dishModalBackdrop.addEventListener("click", closeDishModal);
if (dishModalClose) dishModalClose.addEventListener("click", closeDishModal);
if (dishModalPrev) dishModalPrev.addEventListener("click", () => stepDishModal(-1));
if (dishModalNext) dishModalNext.addEventListener("click", () => stepDishModal(1));
if (dishModalReserve) dishModalReserve.addEventListener("click", closeDishModal);

window.addEventListener("keydown", (e) => {
  if (!isDishModalOpen()) return;
  if (e.key === "Escape") {
    closeDishModal();
  } else if (e.key === "ArrowLeft") {
    stepDishModal(-1);
  } else if (e.key === "ArrowRight") {
    stepDishModal(1);
  }
});

function applyMenuFilter(filter = "all", shouldScroll = false) {
  buildMenuOnce();
  if (!menuGrid) return;

  stopAllMenuVideos();

  let shown = 0;
  const cards = menuGrid.querySelectorAll(".dish-card");
  cards.forEach((card) => {
    const match = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("is-hidden", !match);
    card.classList.remove("filter-pop");
    if (match) {
      shown += 1;
      // Trigger subtle pop only on the first row batch for instant responsiveness
      if (shown <= 9) {
        void card.offsetWidth;
        card.classList.add("filter-pop");
      }
    }
  });

  if (menuCountEl) {
    menuCountEl.textContent = `Showing ${shown} of ${menuData.length} dishes`;
  }

  filterBtns.forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (shouldScroll && menuSection) {
    const offset = window.innerWidth <= 720 ? 68 : 84;
    const top = menuSection.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyMenuFilter(btn.dataset.filter, true);
  });
});

// 05. SCROLL REVEAL & NAVIGATION (WITH HASHCHANGE + SINGLE HERO INTRO)
let revealObserver = null;
function observeReveals() {
  const elements = document.querySelectorAll(".page-view.active .reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px -10px 0px" });

  elements.forEach((el) => {
    revealObserver.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      el.classList.add("visible");
    }
  });
}

const VALID_PAGES = ["home", "menu", "reservations", "location", "contact"];
const pages = document.querySelectorAll(".page-view");
const pageLinks = document.querySelectorAll("[data-page-link]");
const heroEl = document.querySelector(".hero");
let heroAnimatedOnce = false;

/** @param {string} pageName */
function showPage(pageName) {
  const safePage = VALID_PAGES.includes(pageName) ? pageName : "home";
  const targetPage = document.getElementById(`page-${safePage}`);
  if (!targetPage) return;

  pages.forEach((p) => p.classList.remove("active"));
  targetPage.classList.add("active");

  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("active", a.dataset.pageLink === safePage);
  });

  if (safePage === "home" && heroEl) {
    if (!heroAnimatedOnce && !prefersReducedMotion) {
      heroAnimatedOnce = true;
      heroEl.classList.add("hero-animate");
      setTimeout(() => heroEl.classList.remove("hero-animate"), 1200);
    } else {
      heroEl.classList.remove("hero-animate");
    }
  }

  if (safePage === "menu") {
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
    applyMenuFilter(activeFilter, false);
  } else {
    stopAllMenuVideos();
  }

  closeDishModal();
  closeMenu();
  window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => observeReveals());
}

pageLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = link.dataset.pageLink;
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    } else {
      showPage(page);
    }
  });
});

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#", "");
  showPage(VALID_PAGES.includes(hash) ? hash : "home");
});

window.addEventListener("DOMContentLoaded", () => {
  const initialHash = window.location.hash.replace("#", "");
  showPage(VALID_PAGES.includes(initialHash) ? initialHash : "home");
});

// 06. HERO PARALLAX
const heroVideo = document.querySelector(".hero-video");
window.addEventListener("scroll", () => {
  if (prefersReducedMotion || !heroVideo || window.scrollY > 900) return;
  heroVideo.style.transform = `scale(1.04) translateY(${window.scrollY * 0.1}px)`;
}, { passive: true });

// 07. FORMS (WITH VALIDATION, MONDAY BLOCK & CLEAR FEEDBACK) & YEAR
function showFeedback(el, message, isError = false) {
  if (!el) return;
  el.textContent = message;
  el.classList.toggle("error", isError);
  el.classList.add("show");
}

function getTodayLocalISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseLocalDate(isoStr) {
  const parts = isoStr.split("-").map(Number);
  if (parts.length !== 3) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

const resForm = document.getElementById("reservationForm");
const resDateInput = document.getElementById("resDate");
const resFeedback = document.getElementById("resFeedback");

if (resDateInput) {
  resDateInput.min = getTodayLocalISO();
  resDateInput.addEventListener("change", () => {
    const dt = parseLocalDate(resDateInput.value);
    if (dt && dt.getDay() === 1) {
      showFeedback(resFeedback, "Sorry, ÉLÉGANCE is closed on Mondays. Please choose Tuesday through Sunday.", true);
    } else if (resFeedback && resFeedback.classList.contains("error")) {
      resFeedback.classList.remove("show", "error");
    }
  });
}

if (resForm && resFeedback) {
  resForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("resName").value.trim();
    const phone = document.getElementById("resPhone").value.trim();
    const dateVal = resDateInput ? resDateInput.value : "";
    const timeSelect = document.getElementById("resTime");
    const guestsSelect = document.getElementById("resGuests");

    if (!name || !phone || !dateVal || !timeSelect.value) {
      showFeedback(resFeedback, "Please fill in your name, phone number, preferred date, and time.", true);
      return;
    }

    const todayISO = getTodayLocalISO();
    if (dateVal < todayISO) {
      showFeedback(resFeedback, "Please select today or a future date for your reservation.", true);
      return;
    }

    const selectedDate = parseLocalDate(dateVal);
    if (selectedDate && selectedDate.getDay() === 1) {
      showFeedback(resFeedback, "Sorry, ÉLÉGANCE is closed on Mondays. Please choose Tuesday through Sunday.", true);
      return;
    }

    const formattedDate = selectedDate
      ? selectedDate.toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" })
      : dateVal;
    const timeLabel = timeSelect.options[timeSelect.selectedIndex]?.text || timeSelect.value;
    const guestsLabel = guestsSelect.options[guestsSelect.selectedIndex]?.text || `${guestsSelect.value} Guests`;

    showFeedback(
      resFeedback,
      `Thank you, ${name}! Your demo reservation for ${guestsLabel} on ${formattedDate} at ${timeLabel} has been received.`,
      false
    );
    resForm.reset();
    if (resDateInput) resDateInput.min = todayISO;
  });
}

const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");
if (contactForm && contactFeedback) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
      showFeedback(contactFeedback, "Please complete all fields before sending your message.", true);
      return;
    }
    if (!email.includes("@")) {
      showFeedback(contactFeedback, "Please enter a valid email address.", true);
      return;
    }

    showFeedback(contactFeedback, `Thank you, ${name}! Your message has been sent (demo mode).`, false);
    contactForm.reset();
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
