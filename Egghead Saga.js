let singlesaga = document.getElementById("singlesaga");

let FinalSaga = [

    { name: "Volume 105 – The New Era", img: "volume105.webp" },
    { name: "Volume 106 – A Genius’s Dream", img: "volume106.webp" },
    { name: "Volume 107 – The Will of Ohara", img: "volume107.webp" },
    { name: "Volume 108 – The Hero of the Marines", img: "volume108.webp" },
    { name: "Volume 109 – Siege of Egghead", img: "volume109.webp" },
    { name: "Volume 110 – The Future Island Showdown", img: "volume110.webp" }

];

for (let volume of FinalSaga) {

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
