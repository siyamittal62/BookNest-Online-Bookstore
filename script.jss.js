// BOOK DATABASE

const books = [
    {id:1, name:"Atomic Habits", author:"James Clear", category:"Self-Help", price:399, old:499, rating:4.9, image:"https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg", description:"A practical guide to building good habits and breaking bad ones."},

    {id:2, name:"The Alchemist", author:"Paulo Coelho", category:"Fiction", price:299, old:399, rating:4.8, image:"https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg", description:"An inspiring story about following your dreams."},

    {id:3, name:"Clean Code", author:"Robert C. Martin", category:"Technology", price:550, old:699, rating:4.9, image:"https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg", description:"Learn the principles of writing clean and maintainable code."},

    {id:4, name:"Rich Dad Poor Dad", author:"Robert Kiyosaki", category:"Business", price:350, old:450, rating:4.7, image:"https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg", description:"Learn financial literacy and understand how money works."},

    {id:5, name:"A Brief History of Time", author:"Stephen Hawking", category:"Science", price:450, old:550, rating:4.8, image:"https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg", description:"Explore the mysteries of space, time and the universe."},

    {id:6, name:"The Psychology of Money", author:"Morgan Housel", category:"Business", price:320, old:420, rating:4.9, image:"https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg", description:"Understand the relationship between money and human behaviour."},

    {id:7, name:"Ikigai", author:"Hector Garcia", category:"Self-Help", price:280, old:350, rating:4.7, image:"https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg", description:"Discover the Japanese concept of finding purpose in life."},

    {id:8, name:"The Great Gatsby", author:"F. Scott Fitzgerald", category:"Fiction", price:250, old:320, rating:4.6, image:"https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg", description:"A classic novel about ambition, love and the American Dream."}
];

// LOAD SAVED DATA

let cart = JSON.parse(localStorage.getItem("bookCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("bookWishlist")) || [];
let orders = JSON.parse(localStorage.getItem("bookOrders")) || [];

let selectedCategory = "All";
let discountApplied = false;

// DISPLAY BOOKS

function displayBooks(list) {

    const grid = document.getElementById("book-grid");

    if (list.length === 0) {
        grid.innerHTML = `<p class="empty-message">No books found. Try another search.</p>`;
        return;
    }

    grid.innerHTML = list.map(book => `
        <div class="book-card">

            <div class="book-image">
                <img src="${book.image}"
                alt="${book.name}"
                onerror="this.src='https://placehold.co/200x250?text=Book'">

                <button class="wish-btn" onclick="toggleWishlist(${book.id})">
                    ${wishlist.includes(book.id) ? "♥" : "♡"}
                </button>
            </div>

            <div class="book-info">
                <span class="book-category">${book.category}</span>
                <h3>${book.name}</h3>
                <p class="author">By ${book.author}</p>
                <div class="rating">★ ${book.rating} / 5</div>

                <div class="price-row">
                    <span class="price">
                        ₹${book.price}
                        <span class="old-price">₹${book.old}</span>
                    </span>
                </div>

                <button class="add-btn" onclick="addToCart(${book.id})">
                    Add to Cart +
                </button>

                <button class="details-btn" onclick="showDetails(${book.id})">
                    View Details
                </button>
            </div>

        </div>
    `).join("");
}

// SEARCH BOOKS

document.getElementById("search").addEventListener("input", function() {
    filterBooks();
});

function filterBooks() {

    const search = document.getElementById("search").value.toLowerCase();

    const filtered = books.filter(book => {

        const matchesSearch =
            book.name.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "All" ||
            book.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayBooks(filtered);
}

// CATEGORY FILTER

function selectCategory(category) {

    selectedCategory = category;

    document.querySelectorAll(".filter").forEach(button => {
        button.classList.toggle(
            "active",
            button.innerText === category
        );
    });

    filterBooks();

    document.getElementById("shop").scrollIntoView({
        behavior:"smooth"
    });
}

// SORT BOOKS

function sortBooks() {

    const sort = document.getElementById("sort").value;

    let sorted = [...books];

    if(sort === "low") {
        sorted.sort((a,b) => a.price - b.price);
    }

    if(sort === "high") {
        sorted.sort((a,b) => b.price - a.price);
    }

    if(sort === "rating") {
        sorted.sort((a,b) => b.rating - a.rating);
    }

    const search = document.getElementById("search").value.toLowerCase();

    sorted = sorted.filter(book =>
        (selectedCategory === "All" || book.category === selectedCategory) &&
        (book.name.toLowerCase().includes(search) ||
         book.author.toLowerCase().includes(search))
    );

    displayBooks(sorted);
}

// ADD TO CART

function addToCart(id) {

    const book = books.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if(existing) {
        existing.quantity++;
    } else {
        cart.push({...book, quantity:1});
    }

    saveCart();
    showToast(book.name + " added to cart!");
}

// SAVE CART

function saveCart() {

    localStorage.setItem("bookCart", JSON.stringify(cart));

    updateCart();
}

// UPDATE CART

function updateCart() {

    const count = cart.reduce((sum,item) =>
        sum + item.quantity,0
    );

    document.getElementById("cart-count").innerText = count;

    displayCart();
}

// DISPLAY CART

function displayCart() {

    const container = document.getElementById("cart-items");

    if(cart.length === 0) {
        container.innerHTML = "<p>Your shopping bag is empty.</p>";
    } else {

        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>

                    <div class="qty-controls">
                        <button onclick="changeQuantity(${item.id},-1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id},1)">+</button>
                    </div>
                </div>

                <button class="remove-item"
                onclick="removeItem(${item.id})">Remove</button>
            </div>
        `).join("");
    }

    calculateTotal();
}

// QUANTITY MANAGEMENT

function changeQuantity(id,change) {

    const item = cart.find(book => book.id === id);

    if(!item) return;

    item.quantity += change;

    if(item.quantity <= 0) {
        cart = cart.filter(book => book.id !== id);
    }

    saveCart();
}

// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();

    showToast("Book removed from cart.");
}

// CALCULATE TOTAL

function calculateTotal() {

    const subtotal = cart.reduce((sum,item) =>
        sum + item.price * item.quantity,0
    );

    const discount = discountApplied ? Math.round(subtotal * 0.10) : 0;

    document.getElementById("subtotal").innerText = subtotal;
    document.getElementById("discount").innerText = discount;
    document.getElementById