let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [
    { name: "Volume 46 – Adventure on Ghost Island", img: "volume46.webp" },
   
    { name: "Volume 47 – Cloudy, Partly Bony", img: "volume47.jpg" },
    { name: "Volume 48 – Adventures of Oars", img: "volume48.webp" },
    { name: "Volume 49 – Nightmare Luffy", img: "volume49.webp" },
    { name: "Volume 50 – Arrival", img: "volume50.webp" },
   
    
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

