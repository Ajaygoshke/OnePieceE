let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [
   
    { name: "Volume 24 – People's Dreams", img: "volume24.jpg" },
    { name: "Volume 25 – The 100 Million Man", img: "volume25.jpg" },
    { name: "Volume 26 – Adventure on God's Island", img: "volume26.jpg" },
    { name: "Volume 27 – Overture", img: "volume27.jpg" },
    { name: "Volume 28 – Wyper the Berserker", img: "volume28.webp" },
    { name: "Volume 29 – Ordeal of Love", img: "volume29.jpg" },
    { name: "Volume 30 – Capriccio", img: "volume30.jpg" },
    { name: "Volume 31 – Here We Go", img: "volume31.jpg" },
    { name: "Volume 32 – Love Song", img: "volume32.webp" },
    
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





