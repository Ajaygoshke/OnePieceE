let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [
    { name: "Volume 33 – Davy Back Fight!!", img: "volume33.webp" },
    { name: "Volume 34 – The City of Water", img: "volume34.jpg" },
    { name: "Volume 35 – Captain", img: "volume35.jpg" },
    { name: "Volume 36 – Ninth Justice", img: "volume36.webp" },
    { name: "Volume 37 – Tom", img: "volume37.webp" },
    { name: "Volume 38 – Rocketman!!", img: "volume38.jpg" },
    { name: "Volume 39 – Scramble", img: "volume39.webp" },
    { name: "Volume 40 – Gear", img: "volume40.webp" },
    { name: "Volume 41 – Declaration of War", img: "volume41.jpg" },
    { name: "Volume 42 – Pirates vs. CP9", img: "volume42.jpg" },
    { name: "Volume 43 – Legend of a Hero", img: "volume43.jpg" },
    { name: "Volume 44 – Let's Go Back", img: "volume44.jpg" },
    { name: "Volume 45 – You Have My Sympathy", img: "volume45.jpg" },
    { name: "Volume 46 – Adventure on Ghost Island", img: "volume46.webp" },
];



for (let volume of Eastbluesaga) {

    let div = document.createElement("div");
    div.classList.add("card");

    let img = document.createElement("img");
    img.src = volume.img;
    div.appendChild(img);

    let h1 = document.createElement("h1");
    h1.textContent = volume.name;
    div.appendChild(h1);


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

    div.appendChild(button);
    singlesaga.appendChild(div)
}





