let singlesaga = document.getElementById("singlesaga");

let ElbafSaga = [

    { name: "Volume 111 – The Giants of Elbaf", img: "volume_111.webp" },
    { name: "Volume 112 – The Land of Warriors", img: "volume112.webp" },
    { name: "Volume 113 – The Sun God Returns", img: "volume113.webp" }

];

for (let volume of ElbafSaga) {

    let card = document.createElement("div");
    card.classList.add("card");

    let img = document.createElement("img");
    img.src = volume.img;
    img.alt = volume.name;
    card.appendChild(img);

    let h2 = document.createElement("h2");
    h2.textContent = volume.name;
    card.appendChild(h2);

    let button = document.createElement("button");
    button.textContent = "Add to Cart";
button.addEventListener("click", function () {

    let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    let exists = cartItems.find(item => item.name === volume.name);

    if (!exists) {
        cartItems.push(volume);
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
        alert("Added to cart!");
    } else {
        alert("Already in cart!");
    }
});

    card.appendChild(button);

    singlesaga.appendChild(card);
}
