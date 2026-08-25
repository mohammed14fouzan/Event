/* ============================================================
   EVENTRIX — script.js
   Vanilla JS only. Everything runs on mock data, no backend.
   ============================================================ */

/* ---------- 1. MOCK EVENT DATA ----------
   To add a new event, just add another object to this array
   with the same fields. That's it — the grid re-renders itself. */
const events = [
  {
    id: 1,
    name: "Tech Future Summit 2026",
    category: "Technology",
    date: "March 14, 2026",
    location: "Chennai Trade Centre",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=60",
    description: "Three days of keynotes, hands-on labs and networking with the builders shaping AI, robotics and the next generation of the web."
  },
  {
    id: 2,
    name: "Chennai Music Festival",
    category: "Music",
    date: "April 2, 2026",
    location: "Marina Open Grounds, Chennai",
    price: "₹899",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&auto=format&fit=crop&q=60",
    description: "A full-day, multi-stage festival featuring indie bands, classical fusion acts and food stalls from across the city."
  },
  {
    id: 3,
    name: "AI & Innovation Conference",
    category: "Technology",
    date: "May 10, 2026",
    location: "IIT Madras Research Park",
    price: "₹1,199",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop&q=60",
    description: "Leading researchers and founders unpack the latest breakthroughs in machine learning, robotics and applied AI."
  },
  {
    id: 4,
    name: "Startup Connect 2026",
    category: "Business",
    date: "March 28, 2026",
    location: "WeWork Prestige, Chennai",
    price: "Free",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&auto=format&fit=crop&q=60",
    description: "Pitch sessions, investor roundtables and mixers for early-stage founders looking to raise their first round."
  },
  {
    id: 5,
    name: "Campus Hackathon",
    category: "Technology",
    date: "April 18, 2026",
    location: "Anna University, Chennai",
    price: "Free",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&auto=format&fit=crop&q=60",
    description: "A 24-hour build sprint for student teams, with mentors on-site and prizes for the top five projects."
  },
  {
    id: 6,
    name: "Stand Up Night",
    category: "Comedy",
    date: "March 21, 2026",
    location: "The Hive, Chennai",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=600&auto=format&fit=crop&q=60",
    description: "An evening of stand-up from four of the city's sharpest comics, with an open-mic opener to kick things off."
  }
];

/* Tracks which event ids are favorited */
const favorites = new Set();

/* Current filter state */
let activeCategory = "all";
let activeSearchTerm = "";

/* ---------- 2. RENDER EVENT CARDS ---------- */
const eventGrid = document.getElementById("eventGrid");
const noResults = document.getElementById("noResults");

function createEventCard(event) {
  const card = document.createElement("div");
  card.className = "event-card";
  card.dataset.id = event.id;

  const isFav = favorites.has(event.id);

  card.innerHTML = `
    <div class="event-image">
      <img src="${event.image}" alt="${event.name}" />
      <span class="event-category-tag">${event.category}</span>
      <button class="favorite-btn ${isFav ? "active" : ""}" data-id="${event.id}" aria-label="Toggle favorite">
        ${isFav ? "❤️" : "🤍"}
      </button>
    </div>
    <div class="event-body">
      <h3>${event.name}</h3>
      <div class="event-meta">
        <span>📅 ${event.date}</span>
        <span>📍 ${event.location}</span>
      </div>
      <div class="event-footer">
        <span class="event-price">${event.price}</span>
        <button class="view-details-btn" data-id="${event.id}">View Details</button>
      </div>
    </div>
  `;
  return card;
}

function renderEvents(list) {
  eventGrid.innerHTML = "";

  if (list.length === 0) {
    noResults.hidden = false;
    return;
  }
  noResults.hidden = true;

  list.forEach((event) => {
    eventGrid.appendChild(createEventCard(event));
  });
}

/* ---------- 3. FILTERING (search + category combined) ---------- */
function applyFilters() {
  const term = activeSearchTerm.trim().toLowerCase();

  const filtered = events.filter((event) => {
    const matchesCategory = activeCategory === "all" || event.category === activeCategory;
    const matchesSearch =
      term === "" ||
      event.name.toLowerCase().includes(term) ||
      event.location.toLowerCase().includes(term);
    return matchesCategory && matchesSearch;
  });

  renderEvents(filtered);
}

/* ---------- 4. CATEGORY FILTER CLICKS ---------- */
const categoryGrid = document.getElementById("categoryGrid");
const categoryCards = categoryGrid.querySelectorAll(".category-card");

categoryCards[0].classList.add("active"); // "All Events" starts active

categoryGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".category-card");
  if (!card) return;

  categoryCards.forEach((c) => c.classList.remove("active"));
  card.classList.add("active");

  activeCategory = card.dataset.category;
  applyFilters();

  // Scroll to the events section so the user sees the filtered results
  document.getElementById("events").scrollIntoView({ behavior: "smooth" });
});

/* ---------- 5. SEARCH BAR ---------- */
const searchEventInput = document.getElementById("searchEvent");
const searchBtn = document.getElementById("searchBtn");

function runSearch() {
  activeSearchTerm = searchEventInput.value;
  applyFilters();
}

searchBtn.addEventListener("click", runSearch);
searchEventInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") runSearch();
});

/* ---------- 6. FAVORITE TOGGLE (event delegation, works after re-render) ---------- */
eventGrid.addEventListener("click", (e) => {
  const favBtn = e.target.closest(".favorite-btn");
  if (favBtn) {
    const id = Number(favBtn.dataset.id);
    if (favorites.has(id)) {
      favorites.delete(id);
      favBtn.classList.remove("active");
      favBtn.textContent = "🤍";
    } else {
      favorites.add(id);
      favBtn.classList.add("active");
      favBtn.textContent = "❤️";
    }
    return;
  }

  const detailsBtn = e.target.closest(".view-details-btn");
  if (detailsBtn) {
    const id = Number(detailsBtn.dataset.id);
    openModal(id);
  }
});

/* ---------- 7. EVENT DETAILS MODAL ---------- */
const modalOverlay = document.getElementById("modalOverlay");
const modalClose = document.getElementById("modalClose");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalName = document.getElementById("modalName");
const modalDate = document.getElementById("modalDate");
const modalLocation = document.getElementById("modalLocation");
const modalDesc = document.getElementById("modalDesc");
const modalPrice = document.getElementById("modalPrice");
const modalTicketBtn = document.getElementById("modalTicketBtn");

function openModal(id) {
  const event = events.find((ev) => ev.id === id);
  if (!event) return;

  modalImage.src = event.image;
  modalImage.alt = event.name;
  modalCategory.textContent = event.category;
  modalName.textContent = event.name;
  modalDate.textContent = `📅 ${event.date}`;
  modalLocation.textContent = `📍 ${event.location}`;
  modalDesc.textContent = event.description;
  modalPrice.textContent = event.price;

  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
modalTicketBtn.addEventListener("click", () => {
  alert(`Tickets for "${modalName.textContent}" are on the way! (Demo only — no backend connected.)`);
});

/* ---------- 8. MOBILE HAMBURGER MENU ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile menu after tapping any link inside it
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

/* ---------- 9. NAVBAR BACKGROUND ON SCROLL ---------- */
const navbar = document.getElementById("navbar");

function handleNavbarScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 12);
}
window.addEventListener("scroll", handleNavbarScroll);
handleNavbarScroll();

/* ---------- 10. "CREATE EVENT" / "GET TICKETS" ALERTS ---------- */
function createEventAlert(e) {
  e.preventDefault();
  alert("Create Event is coming soon! This is a frontend-only demo, so there's no backend to save your event yet.");
}

document.getElementById("createEventNavBtn").addEventListener("click", createEventAlert);
document.getElementById("createEventHeroBtn").addEventListener("click", createEventAlert);
document.getElementById("createEventCtaBtn").addEventListener("click", createEventAlert);
document.getElementById("footerCreateEvent").addEventListener("click", createEventAlert);

document.getElementById("getTicketsBtn").addEventListener("click", () => {
  alert("Tickets for TECH FUTURE SUMMIT 2026 are on the way! (Demo only — no backend connected.)");
});

/* ---------- 11. NEWSLETTER EMAIL VALIDATION ---------- */
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

function isValidEmail(email) {
  // Simple, readable email pattern — good enough for frontend validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = newsletterEmail.value.trim();

  newsletterMessage.hidden = false;

  if (!isValidEmail(email)) {
    newsletterMessage.textContent = "Please enter a valid email address.";
    newsletterMessage.classList.add("error");
    return;
  }

  newsletterMessage.classList.remove("error");
  newsletterMessage.textContent = "Thanks for subscribing to Eventrix!";
  newsletterForm.reset();
});

/* ---------- 12. INITIAL RENDER ---------- */
renderEvents(events);
