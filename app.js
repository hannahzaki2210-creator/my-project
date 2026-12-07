// Catalog books (single source across the site)
const catalogBooks = {
  "1": {
    id: "1",
    title: "It ends with us",
    author: "Colleen Hoover",
    category: "Romance",
    pages: "384 pages",
    price: 12.99,
    stock: 24,
    img: "book4.JPG",
    desc: "Lily Bloom moves to Boston to start a new life and open her own business, only to face difficult choices about love, resilience, and breaking old cycles."
  },
  "2": {
    id: "2",
    title: "The fault in our stars",
    author: "John Green",
    category: "Drama",
    pages: "313 pages",
    price: 9.50,
    stock: 15,
    img: "book1.JPG",
    desc: "Hazel and Gus are two extraordinary teenagers who share an acerbic wit, a disdain for the conventional, and a love that sweeps them on an unforgettable journey."
  },
  "3": {
    id: "3",
    title: "The way I used to be",
    author: "Amber Smith",
    category: "Drama",
    pages: "368 pages",
    price: 14.00,
    stock: 19,
    img: "book2.JPG",
    desc: "Eden was always good at being good, until one night changes everything and forces her to find her voice again over four years of high school."
  },
  "4": {
    id: "4",
    title: "Never lie",
    author: "Freida McFadden",
    category: "Thriller",
    pages: "290 pages",
    price: 11.25,
    stock: 8,
    img: "book3.JPG",
    desc: "Newlyweds Tricia and Ethan are searching for the house of their dreams, but when they get stranded in a remote manor, dark secrets begin to surface."
  },
  "5": {
    id: "5",
    title: "The Housemaid",
    author: "Freida McFadden",
    category: "Thriller",
    pages: "336 pages",
    price: 12.50,
    stock: 14,
    img: "book5.JPG",
    desc: "Millie takes a job as a live-in housemaid for a wealthy family, hoping for a fresh start, only to discover dangerous secrets behind closed doors."
  },
  "6": {
    id: "6",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    pages: "320 pages",
    price: 14.99,
    stock: 20,
    img: "book6.JPG",
    desc: "A practical guide on how small daily habits compound over time to create big improvements in life, work, and mindset."
  },
  "7": {
    id: "7",
    title: "The Summer I Turned Pretty",
    author: "Jenny Han",
    category: "Romance",
    pages: "276 pages",
    price: 11.99,
    stock: 16,
    img: "book7.JPG",
    desc: "Belly looks forward to every summer at Cousins Beach with Conrad and Jeremiah, until one summer changes her relationships forever."
  }
};
// Cart helpers
function getCart() {
  return JSON.parse(localStorage.getItem("pageTurnerCart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("pageTurnerCart", JSON.stringify(cart));
}

function addToCart(bookId, qtyToAdd) {
  const book = catalogBooks[bookId];
  if (!book) return;

  const qty = Math.max(1, parseInt(qtyToAdd, 10) || 1);
  const cart = getCart();
  const existing = cart.find((item) => item.id === book.id);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: book.id,
      title: book.title,
      price: book.price,
      qty: qty
    });
  }

  saveCart(cart);
  alert('Added "' + book.title + '" to cart.');
}

// Add to cart buttons on Home & Catalog
document.querySelectorAll(".add-cart-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    addToCart(this.dataset.id, 1);
  });
});

// 1. Catalog Filter
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const booksGrid = document.getElementById("booksGrid");

if (searchInput && categorySelect && booksGrid) {
  const cards = booksGrid.querySelectorAll(".card");
  const noResults = document.getElementById("noResults");

  function filterBooks() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCategory = categorySelect.value;
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.dataset.title.toLowerCase();
      const author = card.dataset.author.toLowerCase();
      const category = card.dataset.category;

      const matchesSearch = title.includes(query) || author.includes(query);
      const matchesCategory = selectedCategory === "all" || category === selectedCategory;

      if (matchesSearch && matchesCategory) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  searchInput.addEventListener("input", filterBooks);
  categorySelect.addEventListener("change", filterBooks);
}

// 2. Book Details
const bookTitleEl = document.getElementById("bookTitle");

if (bookTitleEl) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("book") || "1";
  const book = catalogBooks[id] || catalogBooks["1"];

  const imgEl = document.getElementById("bookImg");
  imgEl.src = book.img;
  imgEl.alt = book.title;
  bookTitleEl.textContent = book.title;
  document.getElementById("bookMeta").textContent = "by " + book.author + " · " + book.category + " · " + book.pages;
  document.getElementById("bookDesc").textContent = book.desc;
  document.getElementById("bookPrice").textContent = "$" + book.price.toFixed(2);
  document.getElementById("bookStock").textContent = "In Stock (" + book.stock + " available)";

  const detailsAddBtn = document.getElementById("detailsAddBtn");
  const qtyInput = document.getElementById("qty");

  if (detailsAddBtn && qtyInput) {
    detailsAddBtn.addEventListener("click", function () {
      addToCart(book.id, qtyInput.value);
    });
  }
}

// 3. Shopping Cart
const cartBody = document.getElementById("cartBody");

if (cartBody) {
  const subtotalEl = document.getElementById("cartSubtotal");

  function renderCart() {
    const cart = getCart();
    cartBody.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
      cartBody.innerHTML = '<tr><td colspan="5">Your cart is empty.</td></tr>';
      subtotalEl.textContent = "$0.00";
      return;
    }

    cart.forEach((item, index) => {
      const rowTotal = item.price * item.qty;
      subtotal += rowTotal;

      const tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + item.title + "</td>" +
        "<td>$" + item.price.toFixed(2) + "</td>" +
        '<td><input type="number" class="cart-qty" data-index="' + index + '" min="1" value="' + item.qty + '" /></td>' +
        "<td>$" + rowTotal.toFixed(2) + "</td>" +
        '<td><button type="button" class="btn remove-btn" data-index="' + index + '">Remove</button></td>';
      cartBody.appendChild(tr);
    });

    subtotalEl.textContent = "$" + subtotal.toFixed(2);
  }

  cartBody.addEventListener("input", function (e) {
    if (e.target.classList.contains("cart-qty")) {
      const index = parseInt(e.target.dataset.index, 10);
      const newQty = Math.max(1, parseInt(e.target.value, 10) || 1);
      const cart = getCart();
      if (cart[index]) {
        cart[index].qty = newQty;
        saveCart(cart);
        renderCart();
      }
    }
  });

  cartBody.addEventListener("click", function (e) {
    if (e.target.classList.contains("remove-btn")) {
      const index = parseInt(e.target.dataset.index, 10);
      const cart = getCart();
      cart.splice(index, 1);
      saveCart(cart);
      renderCart();
    }
  });

  renderCart();
}

// 4. Checkout
const checkoutForm = document.getElementById("checkoutForm");
const checkoutTotalEl = document.getElementById("checkoutTotal");

if (checkoutForm && checkoutTotalEl) {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  checkoutTotalEl.textContent = "$" + total.toFixed(2);

  checkoutForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const orders = JSON.parse(localStorage.getItem("pageTurnerOrders")) || [
      { id: "#1042", date: "Nov 28, 2026", total: "$31.99", status: "Processing" }
    ];

    const newOrder = {
      id: "#" + Math.floor(1043 + Math.random() * 8950),
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
      }),
      total: "$" + total.toFixed(2),
      status: "Processing"
    };

    orders.unshift(newOrder);
    localStorage.setItem("pageTurnerOrders", JSON.stringify(orders));
    localStorage.removeItem("pageTurnerCart");

    window.location.href = "orders.html";
  });
}

// 5. My Orders
const ordersBody = document.getElementById("ordersBody");

if (ordersBody) {
  const savedOrders = JSON.parse(localStorage.getItem("pageTurnerOrders"));
  if (savedOrders && savedOrders.length > 0) {
    ordersBody.innerHTML = "";
    savedOrders.forEach((order) => {
      const tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + order.id + "</td>" +
        "<td>" + order.date + "</td>" +
        "<td>" + order.total + "</td>" +
        "<td>" + order.status + "</td>";
      ordersBody.appendChild(tr);
    });
  }
}

// 6. Admin: Add & Delete Book
const adminBookForm = document.getElementById("adminBookForm");
const adminBooksBody = document.getElementById("adminBooksBody");

if (adminBookForm && adminBooksBody) {
  Object.values(catalogBooks).forEach((book) => {
    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + book.title + "</td>" +
      "<td>" + book.author + "</td>" +
      "<td>" + book.category + "</td>" +
      "<td>$" + book.price.toFixed(2) + "</td>" +
      "<td>" + book.stock + "</td>" +
      '<td><button type="button" class="btn delete-book-btn">Delete</button></td>';
    adminBooksBody.appendChild(row);
  });

  adminBookForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("bookTitleInput").value;
    const author = document.getElementById("bookAuthorInput").value;
    const category = document.getElementById("bookCategoryInput").value;
    const price = parseFloat(document.getElementById("bookPriceInput").value).toFixed(2);
    const stock = document.getElementById("bookStockInput").value;

    const row = document.createElement("tr");
    row.innerHTML =
      "<td>" + title + "</td>" +
      "<td>" + author + "</td>" +
      "<td>" + category + "</td>" +
      "<td>$" + price + "</td>" +
      "<td>" + stock + "</td>" +
      '<td><button type="button" class="btn delete-book-btn">Delete</button></td>';

    adminBooksBody.appendChild(row);
    adminBookForm.reset();
  });

  adminBooksBody.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-book-btn")) {
      e.target.closest("tr").remove();
    }
  });
}