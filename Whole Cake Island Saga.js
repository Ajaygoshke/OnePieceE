let singlesaga = document.getElementById("singlesaga");

let WholeCakeSaga = [

    { name: "Volume 80 – Opening Speech", img: "volume80.webp" },
    { name: "Volume 81 – And So We Begin", img: "volume81.webp" },
    { name: "Volume 82 – Yonko Commander Charlotte Katakuri", img: "volume82.jpg" },
    { name: "Volume 83 – Emperor of the Sea, Big Mom", img: "volume83.jpg" },
    { name: "Volume 84 – Luffy vs. Sanji", img: "volume84.webp" },
    { name: "Volume 85 – Lies", img: "volume85.webp" },
    { name: "Volume 86 – Yonkou Assassination Plan", img: "volume86.webp" },
    { name: "Volume 87 – Bittersweet", img: "volume87.webp" },
    { name: "Volume 88 – Lion", img: "volume88.webp" },
    { name: "Volume 89 – Bad End Musical", img: "volume89.jpg" },
    { name: "Volume 90 – Sacred Marijoa", img: "volume90.webp" }

];

for (let volume of WholeCakeSaga) {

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
