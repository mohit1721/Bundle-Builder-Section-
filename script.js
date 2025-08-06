 

// Product data (you can swap images in assets/ folder)
const PRODUCTS = [
  { id: 1, name: "Cleansing Serum", price: 499, img: "data:image/jpeg;base64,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" },
  { id: 2, name: "Hydrating Cream", price: 799, img: "https://m.media-amazon.com/images/I/613ofwiJscL.jpg" },
  { id: 3, name: "Sunscreen SPF 50", price: 599, img: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxIREBUTEhISERUQFRUVFRUQDw8QEBUQFRIWGBURFRUYHiggGBolHRUWITEhJSkrLi4wGB8zODMsNygtLisBCgoKDg0OGxAQGi0mICUvLS0tLS4vLS0tLS0tLS8tLS0tLS03LS4tLS0tLS0tLS4tLi0tLS0tLS8tLS8tLS0tLf/AABEIAOEA4QMBIgACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAAAwQCBQYBB//EAEQQAAIBAgQBBgsFBwMEAwAAAAECAAMRBBIhMUEFEyJRYXEGFCMyQoGRobHB8GJyktHhBxUzUlOisiSC8UOTs8IlNHT/xAAaAQEAAwEBAQAAAAAAAAAAAAAAAQIDBAUG/8QAMBEBAAIBAgMFBwQDAQAAAAAAAAECEQMEEiExEzIzUXEiQZGhsdHwFVJhgSM04QX/2gAMAwEAAhEDEQA/APuMREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQESHEVgouTGGrhxoYE0REBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAwq0gwsZUpYco5ItlYd1jLdQnSwvrrraw656+0D5risXWVyOcqCxt57cDMBjq39Wp+N50nKlJXcggdIXB6nGh9uk07YMA2IHsnhakWpea5erSa2rE4Qpja39Sp+N5MuPq/1an43mS4cdUyOHlM281sV8nn7wq/1an43kdXlCrY+VqcfTeZnD9k8OH7JPFbzlGK+SvhOUqp3q1OHpv1Sf94Vf6tT8b9cx8X7J4aEjit5kRVk2Oqf1H/E0hfHVP6j/AImmRoTA0OyRxW804qibGVf52/EZ4uJqH02P+4yXxYdU2fJvJy50BAu5HDZOJ77Sa8VpwTwxGXYcmHyNO+vQXffzRLM8UWFhoBPZ78RiMPJnqRESUEREBERAREQEREBERAREQEREDn+W8JkYMNmNu42/SUigYdom75fHkb9TKfl85pVM8rdxjUd2hPsI+anvNyyRPcs54hplV5uOalsJPckmKq8SiaUxNGXygmBpxwp4lFqMwNGXmAHEe2eKgO0rMJiyHDYYXudhL3I6Zq+bqufVa3zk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" },
  { id: 4, name: "Vitamin C Booster", price: 899, img: "https://m.media-amazon.com/images/I/51xPngFf45L._UF1000,1000_QL80_.jpg" },
  { id: 5, name: "Night Repair Oil", price: 1099, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9pFpA0v7msABt8H7WFdi1l8CXWTVUD58vkw&s" },
  { id: 6, name: "Eye Care Gel", price: 349, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0l1kaOetgSsW9WHClUhy5M2vggcY8kOJkIg&s" }
];

const GOAL = 3; // number items required to unlock discount
const DISCOUNT_RATE = 0.30; // 30%

// DOM refs
const productsEl = document.getElementById("products");
const selectedListEl = document.getElementById("selectedList");
const selectedCountEl = document.getElementById("selectedCount");
const progressFillEl = document.getElementById("progressFill");
const subtotalEl = document.getElementById("subtotal");
const discountRowEl = document.getElementById("discountRow");
const discountAmtEl = document.getElementById("discountAmt");
const totalEl = document.getElementById("total");
const addBundleBtn = document.getElementById("addBundleBtn");

// state: Set of selected product ids
const selected = new Map(); // id -> product

// Utility: format currency (INR)
function formatINR(n){
  return "₹" + n.toFixed(2);
}

// Render product cards
function renderProducts(){
  productsEl.innerHTML = "";
  PRODUCTS.forEach(p => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="meta">
        <div>
          <div class="title">${p.name}</div>
          <div class="price">${formatINR(p.price)}</div>
        </div>
        <div>
          <button class="toggle-btn" data-id="${p.id}" aria-pressed="false">
            <span class="tick">✓</span>
            <span class="label">Add</span>
          </button>
        </div>
      </div>
    `;
    productsEl.appendChild(card);
  });
  // attach listeners
  document.querySelectorAll(".toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => toggleProduct(+btn.dataset.id, btn));
  });
}

// Toggle product selection
function toggleProduct(id, btnElement){
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  if (selected.has(id)){
    // remove
    selected.delete(id);
    btnElement.classList.remove("added");
    btnElement.setAttribute("aria-pressed", "false");
    btnElement.querySelector(".label").textContent = "Add";
  } else {
    // add
    selected.set(id, product);
    btnElement.classList.add("added");
    btnElement.setAttribute("aria-pressed", "true");
    btnElement.querySelector(".label").textContent = "Added";
  }
  updateUI();
}

// Update sidebar and progress
function updateUI(){
  const count = selected.size;
  // progress
  selectedCountEl.textContent = count;
  const pct = Math.min(100, (count / GOAL) * 100);
  progressFillEl.style.width = pct + "%";

  // selected list
  renderSelectedList();

  // pricing
  let subtotal = Array.from(selected.values()).reduce((s,p) => s + p.price, 0);
  subtotalEl.textContent = formatINR(subtotal);

  if (count >= GOAL){
    const discount = subtotal * DISCOUNT_RATE;
    discountAmtEl.textContent = "-" + formatINR(discount);
    discountRowEl.hidden = false;
    const total = subtotal - discount;
    totalEl.textContent = formatINR(total);
    addBundleBtn.disabled = false;
  } else {
    discountRowEl.hidden = true;
    totalEl.textContent = formatINR(subtotal);
    addBundleBtn.disabled = true;
  }
}

// Render selected items inside sidebar
function renderSelectedList(){
  selectedListEl.innerHTML = "";
  if (selected.size === 0){
    const li = document.createElement("li");
    li.className = "empty";
    li.textContent = "No items added yet.";
    selectedListEl.appendChild(li);
    return;
  }

  Array.from(selected.values()).forEach(p => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="name">${p.name}<div style="font-size:12px;color:var(--muted)">${formatINR(p.price)}</div></div>
      <button class="remove" aria-label="Remove ${p.name}" data-id="${p.id}">Remove</button>
    `;
    selectedListEl.appendChild(li);

    li.querySelector(".remove").addEventListener("click", (e) => {
      const id = +e.currentTarget.dataset.id;
      // Un-toggle product button visually
      const btn = document.querySelector(`.toggle-btn[data-id="${id}"]`);
      if (btn){
        btn.classList.remove("added");
        btn.setAttribute("aria-pressed", "false");
        btn.querySelector(".label").textContent = "Add";
      }
      selected.delete(id);
      updateUI();
    });
  });
}

// CTA click - simply log selected bundle
addBundleBtn.addEventListener("click", () => {
  if (selected.size < GOAL) return;
  const items = Array.from(selected.values()).map(p => ({ id: p.id, name: p.name, price: p.price }));
  const subtotal = items.reduce((s,i) => s + i.price, 0);
  const discount = subtotal * (selected.size >= GOAL ? DISCOUNT_RATE : 0);
  const total = subtotal - discount;

  console.log("Bundle added to cart (simulated):", {
    items, subtotal, discount, total
  });

  // small feedback for user
  addBundleBtn.textContent = "Added ✓";
  setTimeout(()=> addBundleBtn.textContent = "Add Bundle to Cart", 1400);
});

// initial render
renderProducts();
updateUI();
