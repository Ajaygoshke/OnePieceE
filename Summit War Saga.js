let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [

    { name: "Volume 51 – Eleven Supernovas", img: "volume51.webp" },
    { name: "Volume 52 – Roger and Rayleigh", img: "volume52.webp" },
    { name: "Volume 53 – Kingdom of Sand", img: "volume53.webp" },
    { name: "Volume 54 – Unstoppable", img: "volume54.webp" },
    { name: "Volume 55 – Okama to Hell", img: "volume55.webp" },
    { name: "Volume 56 – Thank You", img: "volume56.jpg" },
    { name: "Volume 57 – Summit War", img: "volume57.webp" },
    { name: "Volume 58 – The Name of This Era Is “Whitebeard”", img: "volume58.webp" },
    { name: "Volume 59 – Portgas D. Ace Dies", img: "volume59.webp" },
    {name:"Volume 60 – My Little Brother",img:"volume60.jpg"},
    {name:"Volume 61 – Romance Dawn for the New World",img:"volume61.webp"}





    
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





