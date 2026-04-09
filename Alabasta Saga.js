let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [
    { name: " Volume 13 – It's OK", img: "volume13.jpg" },
  
    { name: "Volume 14 – Instinct", img: "volume14.jpg" },
    { name: "Volume 15 – Straight Ahead", img: "volume15.jpg" },
    { name: "Volume 16 – Carrying On His Will", img: "volume16.jpg" },
    { name: "Volume 17 – Hiriluk's Cherry Blossoms", img: "volume17.jpg" },
    { name: "Volume 18 – Ace Arrives", img: "volume18.jpg" },
    { name: "Volume 19 – Rebellion", img: "volume19.jpg" },
    { name: "Volume 20 – Showdown at Alubarna", img: "volume20.webp" },
    { name: "Volume 21 – Utopia", img: "volume21.jpg" },
    { name: "Volume 22 – Hope!!", img: "volume22.webp" },
    { name: "Volume 23 – Vivi's Adventure", img: "volume23.webp" },
];



for (let volume of Eastbluesaga) {

    let div=document.createElement("div");
        div.classList.add("card");

    let img = document.createElement("img");
    img.src = volume.img;
    div.appendChild(img);

    let h1 = document.createElement("h1");
    h1.textContent = volume.name;
    div.appendChild(h1);


    let button=document.createElement("button");
    button.textContent="Add to Cart";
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




