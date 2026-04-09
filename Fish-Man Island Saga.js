let singlesaga = document.getElementById("singlesaga");
let Eastbluesaga = [

    { name: "Volume 61 – Romance Dawn for the New World", img: "volume61.webp" },
    { name: "Volume 62 – Adventure on Fish-Man Island", img: "volume62.webp" },
    { name: "Volume 63 – Otohime and Tiger", img: "volume63.webp" },
    { name: "Volume 64 – 100,000 vs 10", img: "volume64.webp" },
    { name: "Volume 65 – To Zero", img: "volume65.webp" },
    { name: "Volume 66 – The Road Toward the Sun", img: "volume66.webp" },
   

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





