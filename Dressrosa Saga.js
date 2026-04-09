let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [

    { name: "Volume 66 – The Road Toward the Sun", img: "volume66.webp" },
    { name: "Volume 67 – Cool Fight", img: "volume67.webp" },
    { name: "Volume 68 – Alliance", img: "volume68.webp" },
    { name: "Volume 69 – SAD", img: "volume69.webp" },
    { name: "Volume 70 – Doflamingo Appears", img: "volume70.webp" },
    { name: "Volume 71 – Colosseum", img: "volume71.webp" },
    { name: "Volume 72 – Dressrosa’s Forgotten", img: "volume72.webp" },
    { name: "Volume 73 – Operation SOP", img: "volume73.webp" },
    { name: "Volume 74 – Lucy!!", img: "volume74.webp" },
    {name:"Volume 75 – Repay",img:"volume75.webp"},
    {name:"Volume 76 – Smile",img:"volume76.jpg"},
        {name:"Volume 77 – Smile Factory",img:"volume77.webp"},
    {name:"Volume 78 – Champion",img:"volume78.webp"},
    {name:"Volume 79 – Lucy!!",img:"volume79.webp"},
    {name:"Volume 80 – Opening Speech",img:"volume80.webp"}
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





