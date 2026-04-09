let cart = document.getElementById("cart-items");

let allproducts = JSON.parse(localStorage.getItem("cartItems")) || [];

function allistems() {

    cart.innerHTML = ""; // clear before loading

    if (allproducts.length === 0) {
        cart.innerHTML = "<h2>Your Cart is Empty</h2>";
        return;
    }
    cart.textContent="("+cart.length+")";

    for (let i of allproducts) {

        let card = document.createElement('div');
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = i.img;

        let name = document.createElement("h2");
        name.textContent = i.name;

        card.appendChild(img);
        card.appendChild(name);

        cart.appendChild(card);
    }
}

allistems();

// Eastblue saga
let cartsaga = document.getElementById("cart-items");

function allistems() {

    let allproducts = JSON.parse(localStorage.getItem("cartItems")) || [];

    cart.innerHTML = "";

    if (allproducts.length === 0) {
        cart.innerHTML = "<h2>Your Cart is Empty</h2>";
        return;
    }

    allproducts.forEach((item, index) => {

        let card = document.createElement('div');
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;

        let name = document.createElement("h2");
        name.textContent = item.name;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Remove";

        deleteBtn.onclick = function () {

            allproducts.splice(index, 1); // remove item

            localStorage.setItem("cartItems", JSON.stringify(allproducts));

            allistems(); // refresh cart
        };

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(deleteBtn);

        cart.appendChild(card);
    });
}

allistems();


// Alabasta saga

let cartAlabasta = document.getElementById("cart-items");

function loadCart() {

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cart.innerHTML = "";

    if (cartItems.length === 0) {
        cart.innerHTML = "<h2>Your Cart is Empty</h2>";
        return;
    }

    cartItems.forEach((item, index) => {

        let card = document.createElement("div");
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;

        let name = document.createElement("h2");
        name.textContent = item.name;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.onclick = function () {

            cartItems.splice(index, 1);
            localStorage.setItem("cartItems", JSON.stringify(cartItems));

            loadCart(); // refresh
        };

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(removeBtn);

        cart.appendChild(card);
    });
}

loadCart();

// sky island saga
let cartContainer = document.getElementById("cart-items");

function loadCart() {

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {
        cartContainer.innerHTML = "<h2>Your Cart is Empty 🛒</h2>";
        return;
    }

    cartItems.forEach((item, index) => {

        let card = document.createElement("div");
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;

        let name = document.createElement("h2");
        name.textContent = item.name;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {

            cartItems.splice(index, 1); // remove item

            localStorage.setItem("cartItems", JSON.stringify(cartItems));

            loadCart(); // refresh cart
        });

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(removeBtn);

        cartContainer.appendChild(card);
    });
}

loadCart();

// water 7 saga
let cartwater7 = document.getElementById("cart-items");

function loadCart() {

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {
        cartContainer.innerHTML = "<h2>Your Cart is Empty 🛒</h2>";
        return;
    }

    cartItems.forEach((item, index) => {

        let card = document.createElement("div");
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;

        let name = document.createElement("h2");
        name.textContent = item.name;

        // REMOVE BUTTON
        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {

            cartItems.splice(index, 1);

            localStorage.setItem("cartItems", JSON.stringify(cartItems));

            loadCart(); // refresh cart
        });

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(removeBtn);

        cartContainer.appendChild(card);
    });
}

loadCart();


// thriller bark saga
let cartthriller = document.getElementById("cart-items");

function loadCart() {

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartContainer.innerHTML = "";

    if (cartItems.length === 0) {
        cartContainer.innerHTML = "<h2>Your Cart is Empty 🛒</h2>";
        return;
    }

    cartItems.forEach((item, index) => {

        let card = document.createElement("div");
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;

        let name = document.createElement("h2");
        name.textContent = item.name;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {

            cartItems.splice(index, 1);

            localStorage.setItem("cartItems", JSON.stringify(cartItems));

            loadCart(); // reload cart after delete
        });

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(removeBtn);

        cartContainer.appendChild(card);
    });
}

loadCart();



let cartfish = document.getElementById("cart");
let cartCount = document.getElementById("cartCount");

function loadCart() {
    cartContainer.innerHTML = "";

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    cartCount.textContent = "Cart (" + cartItems.length + ")";

    cartItems.forEach((item, index) => {

        let div = document.createElement("div");
        div.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;
        div.appendChild(img);

        let h3 = document.createElement("h3");
        h3.textContent = item.name;
        div.appendChild(h3);

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {
            cartItems.splice(index, 1);
            localStorage.setItem("cartItems", JSON.stringify(cartItems));
            loadCart();
        });

        div.appendChild(removeBtn);

        cartContainer.appendChild(div);
    });
}

loadCart();

let cartDess = document.getElementById("cartContainer");
let totalItems = document.getElementById("totalItems");
let clearCartBtn = document.getElementById("clearCart");

// Get cart data
function getCartItems() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

// Display cart items
function displayCart() {

    cartContainer.innerHTML = "";

    let cartItems = getCartItems();

    if (cartItems.length === 0) {
        cartContainer.innerHTML = "<h2>Your cart is empty</h2>";
        totalItems.textContent = "";
        return;
    }

    cartItems.forEach((item, index) => {

        let div = document.createElement("div");
        div.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;

        let h3 = document.createElement("h3");
        h3.textContent = item.name;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {
            removeItem(index);
        });

        div.appendChild(img);
        div.appendChild(h3);
        div.appendChild(removeBtn);

        cartContainer.appendChild(div);
    });

    totalItems.textContent = "Total Items: " + cartItems.length;
}

// Remove item
function removeItem(index) {

    let cartItems = getCartItems();
    cartItems.splice(index, 1);
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    displayCart();
}

// Clear cart
clearCartBtn.addEventListener("click", function () {
    localStorage.removeItem("cartItems");
    displayCart();
});

// Load cart on page load
displayCart();


let cartwhole = document.getElementById("cartContainer");
let cartCountwhole = document.getElementById("cartCount");
let clearCartBtnwhole= document.getElementById("clearCart");

// Get items from localStorage
function getCartItems() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

// Display cart items
function displayCart() {

    cartContainer.innerHTML = "";
    let cartItems = getCartItems();

    if (cartItems.length === 0) {
        cartContainer.innerHTML = "<h2>Your Cart is Empty</h2>";
        cartCount.textContent = "";
        return;
    }

    cartItems.forEach((item, index) => {

        let card = document.createElement("div");
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;
        img.alt = item.name;

        let name = document.createElement("h3");
        name.textContent = item.name;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {
            removeItem(index);
        });

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(removeBtn);

        cartContainer.appendChild(card);
    });

    cartCount.textContent = "Total Items: " + cartItems.length;
}

// Remove item function
function removeItem(index) {
    let cartItems = getCartItems();
    cartItems.splice(index, 1);
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    displayCart();
}

// Clear Cart
clearCartBtn.addEventListener("click", function () {
    localStorage.removeItem("cartItems");
    displayCart();
});

// Run when page loads
displayCart();






let cartContainerwano = document.getElementById("cartContainer");
let cartCountwano = document.getElementById("cartCount");
let clearCartBtnwano = document.getElementById("clearCart");

// Get items from localStorage
function getCartItems() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

// Display cart items
function displayCart() {

    cartContainer.innerHTML = "";
    let cartItems = getCartItems();

    if (cartItems.length === 0) {
        cartContainer.innerHTML = "<h2>Your Cart is Empty</h2>";
        cartCount.textContent = "";
        return;
    }

    cartItems.forEach((item, index) => {

        let card = document.createElement("div");
        card.classList.add("cart-card");

        let img = document.createElement("img");
        img.src = item.img;
        img.alt = item.name;

        let name = document.createElement("h3");
        name.textContent = item.name;

        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";

        removeBtn.addEventListener("click", function () {
            removeItem(index);
        });

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(removeBtn);

        cartContainer.appendChild(card);
    });

    cartCount.textContent = "Total Items: " + cartItems.length;
}

// Remove item function
function removeItem(index) {
    let cartItems = getCartItems();
    cartItems.splice(index, 1);
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    displayCart();
}

// Clear Cart
clearCartBtn.addEventListener("click", function () {
    localStorage.removeItem("cartItems");
    displayCart();
});

// Run when page loads
displayCart();


let cartContaineregg = document.getElementById("cartContainer");

let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

if (cartItems.length === 0) {
    cartContaineregg.innerHTML = "<h2>Your cart is empty</h2>";
}

cartItems.forEach(item => {

    let div = document.createElement("div");
    div.classList.add("card");

    let img = document.createElement("img");
    img.src = item.img;

    let name = document.createElement("h3");
    name.textContent = item.name;

    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";

    removeBtn.addEventListener("click", function () {
        let updatedCart = cartItems.filter(cartItem => cartItem.name !== item.name);
        localStorage.setItem("cartItems", JSON.stringify(updatedCart));
        location.reload();
    });

    div.appendChild(img);
    div.appendChild(name);
    div.appendChild(removeBtn);

    cartContainer.appendChild(div);
});











let singlesaga = document.getElementById("singlesaga");

let ElbafSaga = [
    { name: "Volume 111 – The Giants of Elbaf", img: "volume_111.webp" },
    { name: "Volume 112 – The Land of Warriors", img: "volume112.webp" },
    { name: "Volume 113 – The Sun God Returns", img: "volume113.webp" }
];

function getCartItems() {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
}

function saveCartItems(items) {
    localStorage.setItem("cartItems", JSON.stringify(items));
}

function updateCartCount() {
    let cartItems = getCartItems();
    let countElement = document.getElementById("cartCount");
    if (countElement) {
        countElement.textContent = cartItems.length;
    }
}

for (let volume of ElbafSaga) {

    let card = document.createElement("div");
    card.classList.add("card");

    let img = document.createElement("img");
    img.src = volume.img;
    img.alt = volume.name;

    let h2 = document.createElement("h2");
    h2.textContent = volume.name;

    let button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.addEventListener("click", function () {

        let cartItems = getCartItems();

        let exists = cartItems.some(item => item.name === volume.name);

        if (!exists) {
            cartItems.push(volume);
            saveCartItems(cartItems);
            alert("Added to cart!");
        } else {
            alert("Already in cart!");
        }


    });

    card.appendChild(img);
    card.appendChild(h2);
    card.appendChild(button);

    singlesaga.appendChild(card);
}

updateCartCount();
