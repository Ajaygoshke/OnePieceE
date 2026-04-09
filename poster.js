let card = document.getElementById("card");

// Get selected poster
let data = JSON.parse(localStorage.getItem("selectedPoster"));

// Get cart items OR create empty array
let allproducts = JSON.parse(localStorage.getItem("cartItems")) || [];

function singleposter() {

    if (!data) {
        card.innerHTML = "<h2>No Poster Selected</h2>";
        return;
    }

    // If stored as single object, convert to array
    if (!Array.isArray(data)) {
        data = [data];
    }

    for (let i of data) {

        let div = document.createElement("div");
        div.classList.add("poster-card");

        let img = document.createElement("img");
        img.src = i.img;

        let name = document.createElement("h2");
        name.textContent = i.name;

        let button = document.createElement("button");
        button.textContent = "Add to Cart";

       let allproducts = JSON.parse(localStorage.getItem("cartItems")) || [];

button.onclick = function () {

    allproducts.push(i);

    localStorage.setItem("cartItems", JSON.stringify(allproducts));

    alert(i.name + " added to cart!");
};


        div.appendChild(img);
        div.appendChild(name);
        div.appendChild(button);

        card.appendChild(div);
    }
}

singleposter();
