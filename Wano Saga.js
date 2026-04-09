let singlesaga = document.getElementById("singlesaga");

let WanoSaga = [

    { name: "Volume 90 – Sacred Marijoa", img: "volume90.webp" },
    { name: "Volume 91 – Adventure in the Land of Wano", img: "volume91.webp" },
    { name: "Volume 92 – Introducing Komurasaki the Oiran", img: "volume92.webp" },
    { name: "Volume 93 – The Star of Ebisu", img: "volume93.webp" },
    { name: "Volume 94 – Soldier's Dream", img: "volume94.webp" },
    { name: "Volume 95 – Oden's Adventure", img: "volume95.webp" },
    { name: "Volume 96 – Wano Country Climax", img: "volume96.webp" },
    { name: "Volume 97 – The Battle in Onigashima Begins", img: "volume97.webp" },
    { name: "Volume 98 – Ancient Types", img: "volume98.webp" },
    { name: "Volume 99 – Straw Hat Luffy", img: "volume99.webp" },
    { name: "Volume 100 – Conqueror’s Haki", img: "volume100.webp" },
    { name: "Volume 101 – Stars Take the Stage", img: "volume101.webp" },
    { name: "Volume 102 – The Dawn of Wano", img: "volume102.webp" },
    { name: "Volume 103 – The Warrior Liberation", img: "volume103.webp" },
    { name: "Volume 104 – Luffy’s Dream", img: "volume104.webp" },
    { name: "Volume 105 – The New Era", img: "volume105.webp" }

];

for (let volume of WanoSaga) {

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
