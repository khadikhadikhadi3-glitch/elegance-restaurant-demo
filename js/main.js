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
setTimeout(hidePreloader, 1800);

// 02. NAVBAR & MOBILE MENU
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  menuToggle.classList.remove("active");
  navLinks.classList.remove("open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// 03. MENU DATA (51 ITEMS — ENGLISH UNIFIED)
const FALLBACK_POSTER = "images/hero-fallback.jpg";

const menuData = [
  { category: "starters", label: "Starters", title: "Grilled Shrimp & Avocado Crostini", video: "videos/1.mp4", desc: "Crisp toasted baguette slices topped with creamy lemon-avocado mash and smoky grilled shrimp.", ingredients: "Baguette, avocado, lime juice, grilled shrimp, olive oil, fresh parsley." },
  { category: "starters", label: "Starters", title: "Spinach, Feta & Sun-Dried Tomato Tartlets", video: "videos/2.mp4", desc: "Golden baked savoury tartlets balancing salty feta cheese with sweet sun-dried tomatoes.", ingredients: "Pastry shell, spinach, feta cheese, sun-dried tomatoes, Mediterranean herbs." },
  { category: "starters", label: "Starters", title: "Mediterranean Tasting Platter", video: "videos/3.mp4", desc: "A refined sharing platter blending fresh, smoky and tangy Mediterranean bite-sized starters.", ingredients: "Caprese skewers, smoked salmon cucumber bites, herb cheese, cured meat & olive rolls, tomato bruschetta." },
  { category: "starters", label: "Starters", title: "Smoked Salmon & Dill Blinis", video: "videos/4.mp4", desc: "Warm mini blinis layered with light herb cream cheese, crisp cucumber and aromatic smoked salmon.", ingredients: "Mini blinis, cream cheese, cucumber slices, smoked salmon, fresh dill." },
  { category: "starters", label: "Starters", title: "Stracciatella & Heirloom Tomato Bruschetta", video: "videos/5.mp4", desc: "Classic toasted bread topped with colourful marinated tomatoes and basil over a creamy cheese base.", ingredients: "Toasted bread, stracciatella cheese, red & yellow cherry tomatoes, basil, balsamic glaze." },
  { category: "starters", label: "Starters", title: "Crispy Beef & Guacamole Cups", video: "videos/6.mp4", desc: "Crisp tortilla cups filled with spiced beef, contrasting with cool guacamole and sour cream.", ingredients: "Tortilla cups, seasoned beef, guacamole, sour cream, shredded cheese, tomatoes, cilantro." },
  { category: "starters", label: "Starters", title: "Mozzarella Sticks & Marinara Sauce", video: "videos/7.mp4", desc: "Golden breaded mozzarella sticks with a melted centre, served with rich herb-infused tomato sauce.", ingredients: "Mozzarella cheese, seasoned breadcrumbs, tomato & garlic marinara sauce, parsley." },

  { category: "salads", label: "Salads", title: "Warm Shrimp & Hazelnut Salad", video: "videos/8.mp4", desc: "Refreshing leafy salad balancing roasted hazelnut crunch, spiced shrimp and balsamic reduction.", ingredients: "Curly lettuce, grilled shrimp, cucumber, tomatoes, crushed hazelnuts, balsamic glaze." },
  { category: "salads", label: "Salads", title: "Avocado, Feta & Citrus Greens", video: "videos/9.mp4", desc: "Light and vibrant mix of sweet cherry tomatoes, creamy avocado slices and bright herb vinaigrette.", ingredients: "Arugula, baby spinach, avocado, colourful cherry tomatoes, feta cubes, olive oil vinaigrette." },
  { category: "salads", label: "Salads", title: "Modern Greek Salad with Avocado", video: "videos/10.mp4", desc: "A rich Mediterranean take on the classic Greek salad with creamy avocado and roasted pine nuts.", ingredients: "Cucumber, cherry tomatoes, red onion, Kalamata olives, avocado, feta, pine nuts, oregano." },
  { category: "salads", label: "Salads", title: "Cucumber, Arugula & Mozzarella Mille-Feuille", video: "videos/11.mp4", desc: "Architectural presentation layering cool cucumber, peppery arugula and crisp herb toast.", ingredients: "Cucumber ribbons, arugula, mini mozzarella balls, cherry tomatoes, toasted bread, balsamic." },

  { category: "soups", label: "Soups", title: "Roasted Tomato & Thyme Velouté", video: "videos/12.mp4", desc: "Velvety roasted tomato soup finished with a swirl of cream, thyme and garlic-cheese toast.", ingredients: "Roasted tomatoes, cooking cream, fresh thyme, cracked black pepper, cheesy garlic bread." },
  { category: "soups", label: "Soups", title: "Green Herb & Zucchini Cream Soup", video: "videos/13.mp4", desc: "Smooth and vibrant green soup balancing velvety cream with fresh chopped garden herbs.", ingredients: "Pureed green vegetables, cream swirl, fresh parsley & herbs, toasted seeds." },
  { category: "soups", label: "Soups", title: "Golden Chicken, Lemon & Dill Broth", video: "videos/14.mp4", desc: "Comforting golden chicken broth brightened with fresh dill and a crisp hint of lemon.", ingredients: "Shredded chicken, diced carrots, spiced broth, fresh dill, lemon slices." },
  { category: "soups", label: "Soups", title: "Garden Vegetable Minestrone", video: "videos/15.mp4", desc: "Hearty Mediterranean vegetable soup bringing together sweet corn, carrots and leafy greens.", ingredients: "Carrots, potatoes, corn, peas, tomatoes, celery, spinach, parsley, vegetable broth." },
  { category: "soups", label: "Soups", title: "Wild Mushroom & Thyme Velouté", video: "videos/16.mp4", desc: "Deep, earthy mushroom cream soup garnished with sautéed mushroom slices and thyme leaves.", ingredients: "Mixed mushrooms, rich cream, garlic, sautéed mushroom topping, fresh thyme." },

  { category: "mains", label: "Main Courses", title: "Roasted Medallions with Caper Herb Sauce", video: "videos/17.mp4", desc: "Carefully roasted medallions paired with creamy herb-caper sauce and golden roasted baby potatoes.", ingredients: "Roasted meat medallions, cream & caper herb sauce, baby potatoes, rosemary, thyme." },
  { category: "mains", label: "Main Courses", title: "Grilled Lamb Chops & Charred Vegetables", video: "videos/18.mp4", desc: "Grilled lamb chops with a glossy jus glaze served alongside charred seasonal vegetables.", ingredients: "Grilled lamb chops, reduced jus glaze, peppers, zucchini, roasted tomatoes, fresh herbs." },
  { category: "mains", label: "Main Courses", title: "Glazed Chicken Quarter on Golden Purée", video: "videos/19.mp4", desc: "Caramelised roasted chicken quarter over silky golden purée with baby carrots and red onion.", ingredients: "Glazed chicken quarter, pumpkin/carrot purée, baby carrots, roasted red onion, rosemary." },
  { category: "mains", label: "Main Courses", title: "Surf & Turf Ribeye with Scallops", video: "videos/20.mp4", desc: "Grilled beef steak crowned with scallops and shrimp in herb cream sauce with asparagus and mash.", ingredients: "Beef steak, scallops, shrimp, garlic-herb cream sauce, grilled asparagus, mashed potatoes." },
  { category: "mains", label: "Main Courses", title: "Stuffed Chicken Roulade & Creamy Polenta", video: "videos/21.mp4", desc: "Stuffed chicken roulade served over creamy golden polenta with rich spiced jus and microgreens.", ingredients: "Chicken roulade, vegetable & herb stuffing, polenta purée, savoury jus, microgreens." },
  { category: "mains", label: "Main Courses", title: "Glazed Beef Fillet, Asparagus & Duchess Potatoes", video: "videos/22.mp4", desc: "Tender glazed beef cut paired with golden duchesse potatoes and wrapped green asparagus.", ingredients: "Beef fillet, demi-glace sauce, duchesse potatoes, green asparagus, chopped scallions." },
  { category: "mains", label: "Main Courses", title: "Pan-Seared Chicken Supreme & Mushroom Sauce", video: "videos/23.mp4", desc: "Pan-seared chicken breast smothered in velvety mushroom sauce beside buttery mashed potatoes.", ingredients: "Chicken breast, brown mushrooms, cream & black pepper sauce, buttered mash, thyme." },

  { category: "seafood", label: "Seafood", title: "Lemon Butter Lobster Tail Skewers", video: "videos/24.mp4", desc: "Flame-grilled lobster tail skewers brushed with garlic-herb butter and served with fresh lemon.", ingredients: "Lobster tails, melted butter, garlic, chopped parsley, lemon wedges, black pepper." },
  { category: "seafood", label: "Seafood", title: "Pan-Seared Salmon & Jumbo Prawns", video: "videos/25.mp4", desc: "Golden herb-crusted salmon fillet paired with spiced shrimp, steamed rice and citrus butter sauce.", ingredients: "Salmon fillet, shrimp, steamed white rice, lemon-herb butter sauce, parsley." },
  { category: "seafood", label: "Seafood", title: "Crispy Shrimp & Spiced Dipping Sauce", video: "videos/26.mp4", desc: "Crispy golden crusted shrimp arranged around a spiced creamy dipping sauce with fresh lime.", ingredients: "Crispy breaded shrimp, creamy spiced dip, lime wedges, fresh herbs." },
  { category: "seafood", label: "Seafood", title: "Whole Garlic Butter & Herb Crab", video: "videos/27.mp4", desc: "Whole crab slowly infused with garlic butter, sea herbs and fresh lemon zest.", ingredients: "Whole crab, garlic butter, parsley, dill, lemon slices, coastal spices." },
  { category: "seafood", label: "Seafood", title: "Seared Salmon on Spinach & Mushrooms", video: "videos/28.mp4", desc: "Crisp-skinned salmon over sautéed spinach and mushrooms finished with velvety herb cream sauce.", ingredients: "Salmon fillet, brown mushrooms, spinach leaves, herb cream sauce, black pepper." },
  { category: "seafood", label: "Seafood", title: "Roasted Scallops in the Shell", video: "videos/29.mp4", desc: "Tender scallops roasted in their shell with seasoned crumbs, garlic butter and citrus wedges.", ingredients: "Scallops in shell, garlic-herb butter, spiced breadcrumbs, lemon & lime wedges, parsley." },
  { category: "seafood", label: "Seafood", title: "Grand Grilled Seafood Platter", video: "videos/30.mp4", desc: "A generous Mediterranean sharing platter of whole grilled fish, prawns, calamari, octopus and sardines.", ingredients: "Whole grilled fish, king prawns, calamari, octopus, sardines, lettuce, grated carrot, lemon." },

  { category: "pasta", label: "Pasta & Risotto", title: "Fusilli with Meatballs, Zucchini & Roasted Tomatoes", video: "videos/31.mp4", desc: "Hearty fusilli in warm tomato sauce with browned meatballs, tender zucchini and roasted tomatoes.", ingredients: "Fusilli pasta, seasoned meatballs, cherry tomatoes, zucchini, tomato sauce, fresh basil." },
  { category: "pasta", label: "Pasta & Risotto", title: "Creamy Penne Carbonara", video: "videos/32.mp4", desc: "Penne pasta folded in silky cheese cream sauce with crispy smoked beef bits and cracked pepper.", ingredients: "Penne pasta, cream & cheese sauce, crispy smoked beef bits, black pepper, parsley." },
  { category: "pasta", label: "Pasta & Risotto", title: "Garlic Butter Chilli Shrimp Spaghetti", video: "videos/33.mp4", desc: "Delicate spaghetti twirled in garlic butter cream topped with spiced shrimp and chilli flakes.", ingredients: "Spaghetti, spiced shrimp, garlic butter cream sauce, red chilli flakes, dried herbs." },
  { category: "pasta", label: "Pasta & Risotto", title: "Sun-Dried Tomato & Parmesan Spaghetti", video: "videos/34.mp4", desc: "Concentrated Mediterranean flavours combining sun-dried tomatoes, grated parmesan and fresh basil.", ingredients: "Spaghetti, sun-dried tomatoes, grated parmesan, olive oil, fresh basil." },
  { category: "pasta", label: "Pasta & Risotto", title: "Fusion Dumpling & Vegetable Ramen", video: "videos/35.mp4", desc: "Warm noodle bowl in spiced broth featuring tender dumplings, shiitake mushrooms and bok choy.", ingredients: "Noodles, dumplings, shiitake mushrooms, bok choy, scallions, sesame seeds, spiced broth." },
  { category: "pasta", label: "Pasta & Risotto", title: "Spicy Grilled Chicken & Soft Egg Ramen", video: "videos/36.mp4", desc: "Rich spicy red-broth noodles topped with glazed grilled chicken, soft-boiled egg and mushrooms.", ingredients: "Ramen noodles, grilled chicken, soft-boiled egg, mushrooms, red chilli, scallions, sesame." },
  { category: "pasta", label: "Pasta & Risotto", title: "Creamy Tortellini with Smoked Beef & Parmesan", video: "videos/37.mp4", desc: "Stuffed tortellini enveloped in velvety cream sauce with crispy bites, parmesan and black pepper.", ingredients: "Stuffed tortellini, cream sauce, crispy smoked beef bits, parmesan, black pepper, parsley." },

  { category: "desserts", label: "Desserts", title: "Vanilla Panna Cotta & Red Berries", video: "videos/38.mp4", desc: "Silky Italian vanilla panna cotta crowned with fresh berries and tangy red-fruit coulis.", ingredients: "Cream, natural vanilla, strawberries, raspberries, blueberries, red-fruit coulis." },
  { category: "desserts", label: "Desserts", title: "Royal Brownie, Ice Cream & Caramel Sundae", video: "videos/39.mp4", desc: "Indulgent layered glass of chocolate and vanilla ice cream, brownie chunks, whipped cream and caramel.", ingredients: "Chocolate & vanilla ice cream, brownie bites, whipped cream, chocolate & caramel sauce, wafer." },
  { category: "desserts", label: "Desserts", title: "Classic Mascarpone & Cocoa Tiramisu", video: "videos/40.mp4", desc: "Authentic Italian tiramisu layering espresso-soaked sponge biscuits with velvety mascarpone and cocoa.", ingredients: "Savoiardi biscuits, mascarpone cheese, espresso, thin chocolate layer, cocoa powder." },
  { category: "desserts", label: "Desserts", title: "Traditional Vanilla Crème Caramel", video: "videos/41.mp4", desc: "Delicate baked custard glazed with glossy amber caramel for a smooth, balanced finish.", ingredients: "Milk, eggs, caramelised sugar, natural vanilla." },
  { category: "desserts", label: "Desserts", title: "Caramelized Bananas & Pecans", video: "videos/42.mp4", desc: "Warm butter-caramelised banana slices paired with toasted pecans and cold vanilla ice cream.", ingredients: "Fresh bananas, warm caramel sauce, pecans, vanilla ice cream." },
  { category: "desserts", label: "Desserts", title: "Grilled Pineapple, Caramel & Vanilla Ice Cream", video: "videos/43.mp4", desc: "Flame-grilled pineapple rings highlighting natural sweetness beside vanilla ice cream and caramel.", ingredients: "Grilled pineapple, golden caramel sauce, vanilla ice cream, fresh mint." },
  { category: "desserts", label: "Desserts", title: "Belgian Waffle with Red Berries", video: "videos/44.mp4", desc: "Crisp-edged, tender Belgian waffle topped with fresh berries and a light dusting of icing sugar.", ingredients: "Belgian waffle batter, strawberries, raspberries, blueberries, powdered sugar." },

  { category: "drinks", label: "Drinks", title: "Classic Virgin Mojito", video: "videos/45.mp4", desc: "Crisp and refreshing mocktail uniting fresh lime acidity, muddled mint and sparkling soda over ice.", ingredients: "Fresh lime, mint leaves, crushed ice, sparkling water, simple syrup." },
  { category: "drinks", label: "Drinks", title: "Strawberry & Banana Smoothie", video: "videos/46.mp4", desc: "Creamy, naturally sweet fruit smoothie balancing ripe banana smoothness with bright strawberry.", ingredients: "Fresh strawberries, ripe banana, chilled milk or yogurt, ice." },
  { category: "drinks", label: "Drinks", title: "Spiced Cinnamon Hot Chocolate", video: "videos/47.mp4", desc: "Velvety hot chocolate crowned with whipped cream, warm cinnamon dusting and a cinnamon stick.", ingredients: "Dark chocolate, hot milk, whipped cream, ground cinnamon, cinnamon stick." },
  { category: "drinks", label: "Drinks", title: "Sparkling Berry Lemonade", video: "videos/48.mp4", desc: "Layered sparkling lemonade blending tart lemon juice with sweet strawberries, blackberries and mint.", ingredients: "Fresh lemon juice, sparkling water, strawberries, blackberries, ice, fresh mint." },
  { category: "drinks", label: "Drinks", title: "Chilled Iced Latte", video: "videos/49.mp4", desc: "Chilled espresso marbled into cold milk over crystal ice for a smooth, energising refreshment.", ingredients: "Freshly brewed espresso, cold milk, ice cubes." },
  { category: "drinks", label: "Drinks", title: "Signature Citrus & Mint Mocktail", video: "videos/50.mp4", desc: "Elegant citrus-forward mocktail garnished with a fresh orange slice and aromatic mint leaves.", ingredients: "Citrus & red fruit juice blend, orange slice, fresh mint." },
  { category: "drinks", label: "Drinks", title: "Vanilla-Caramel & Chocolate Milkshakes", video: "videos/51.mp4", desc: "Classic thick milkshakes offered in vanilla-caramel or rich chocolate, topped with cream and a cherry.", ingredients: "Vanilla or chocolate ice cream, milk, caramel & chocolate drizzle, whipped cream, cherry." }
];

const menuGrid = document.getElementById("menuGrid");
const menuSection = document.querySelector(".menu-section");
const filterBtns = document.querySelectorAll(".filter-btn");

let menuVideoObserver = null;
function ensureMenuVideoObserver() {
  if (menuVideoObserver || !("IntersectionObserver" in window)) return;
  menuVideoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.25 });
}

function getFilteredMenu(filter = "all") {
  return filter === "all" ? menuData : menuData.filter(d => d.category === filter);
}

function renderMenu(filter = "all") {
  if (!menuGrid) return;
  const items = getFilteredMenu(filter);

  menuGrid.innerHTML = items.map((item, i) => {
    const poster = item.image || FALLBACK_POSTER;
    return `
      <article class="dish-card animate-in" data-index="${i}" style="animation-delay:${Math.min(i * 40, 360)}ms">
        <div class="dish-photo">
          ${
            item.video
              ? `<video class="dish-video" src="${item.video}" poster="${poster}" loop muted playsinline preload="metadata"></video>`
              : `<img src="${poster}" alt="${item.title}" loading="eager">`
          }
          <span class="dish-badge">${item.label}</span>
        </div>
        <div class="dish-body">
          <h3>${item.title}</h3>
          <p class="dish-desc">${item.desc}</p>
          <p class="dish-ingredients"><strong>Ingredients:</strong> ${item.ingredients}</p>
        </div>
      </article>
    `;
  }).join("");

  ensureMenuVideoObserver();
  const videos = menuGrid.querySelectorAll("video.dish-video");
  videos.forEach(video => {
    video.addEventListener("error", () => {
      const fallbackSrc = video.getAttribute("poster") || FALLBACK_POSTER;
      const img = document.createElement("img");
      img.src = fallbackSrc;
      img.alt = video.closest(".dish-card")?.querySelector("h3")?.textContent || "Dish";
      img.loading = "eager";
      video.replaceWith(img);
    }, { once: true });

    if (menuVideoObserver) {
      menuVideoObserver.observe(video);
    } else {
      video.play().catch(() => {});
    }
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.filter);
    if (menuSection) {
      const top = menuSection.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  });
});

// 04. SCROLL REVEAL & NAVIGATION
let revealObserver = null;
function observeReveals() {
  const elements = document.querySelectorAll(".page-view.active .reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }

  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: "0px 0px -10px 0px" });

  elements.forEach(el => {
    revealObserver.observe(el);
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      el.classList.add("visible");
    }
  });
}

const pages = document.querySelectorAll(".page-view");
const pageLinks = document.querySelectorAll("[data-page-link]");

/** @param {string} pageName */
function showPage(pageName) {
  const targetPage = document.getElementById(`page-${pageName}`);
  if (!targetPage) return;

  pages.forEach(p => p.classList.remove("active"));
  targetPage.classList.add("active");

  document.querySelectorAll(".nav-links a").forEach(a => {
    a.classList.toggle("active", a.dataset.pageLink === pageName);
  });

  if (pageName === "menu") {
    const activeFilter = document.querySelector(".filter-btn.active")?.dataset.filter || "all";
    renderMenu(activeFilter);
  }

  closeMenu();
  window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => observeReveals());
}

pageLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const page = link.dataset.pageLink;
    window.location.hash = page;
    showPage(page);
  });
});

window.addEventListener("DOMContentLoaded", () => {
  renderMenu("all");
  const initialHash = window.location.hash.replace("#", "");
  if (["home", "menu", "reservations", "location", "contact"].includes(initialHash)) {
    showPage(initialHash);
  } else {
    observeReveals();
  }
});

// 05. HERO PARALLAX
const heroVideo = document.querySelector(".hero-video");
window.addEventListener("scroll", () => {
  if (!heroVideo || window.scrollY > 900) return;
  heroVideo.style.transform = `scale(1.04) translateY(${window.scrollY * 0.12}px)`;
}, { passive: true });

// 06. FORMS & YEAR
const resForm = document.getElementById("reservationForm");
const resFeedback = document.getElementById("resFeedback");
if (resForm && resFeedback) {
  resForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("resName").value;
    const date = document.getElementById("resDate").value;
    const time = document.getElementById("resTime").value;
    resFeedback.textContent = `Thank you, ${name}! Your demo reservation request for ${date} at ${time} has been received.`;
    resFeedback.classList.add("show");
    resForm.reset();
  });
}

const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");
if (contactForm && contactFeedback) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("contactName").value;
    contactFeedback.textContent = `Thank you, ${name}! Your message has been sent (demo mode).`;
    contactFeedback.classList.add("show");
    contactForm.reset();
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
