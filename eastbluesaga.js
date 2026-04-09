let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [
    { name: "Romance Dawn - Volume 1", img: "volume1.jpg" },
    { name: "Buggy the Clown - Volume 2", img: "volume2.jpg" },
    { name: "Don't Get Fooled Again - Volume 3", img: "volume3.jpg" },
    { name: "The Black Cat Pirates - Volume 4", img: "volume4.jpg" },
    { name: "For Whom the Bell Tolls - Volume 5", img: "volume5.jpg" },
    { name: "The Oath - Volume 6", img: "volume6.jpg" },
    { name: "The Crap-Geezer - Volume 7", img: "volume7.jpg" },
    { name: "I Won't Die - Volume 8", img: "volume8.jpg" },
    { name: "Tears - Volume 9", img: "volume9.jpg" },
    { name: "OK, Let's Stand Up! - Volume 10", img: "volume10.jpg" },
    { name: "The Meanest Man in the East - Volume 11", img: "volume11.jpg" },
    { name: "The Legend Begins - Volume 12", img: "volume12.jpg" }
];

for (let volume of Eastbluesaga) {

    let div = document.createElement("div");
    div.classList.add("card");

    let img = document.createElement("img");
    img.src = volume.img;

    let h1 = document.createElement("h1");
    h1.textContent = volume.name;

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

    div.appendChild(img);
    div.appendChild(h1);
    div.appendChild(button);

    singlesaga.appendChild(div);
}






