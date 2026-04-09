let privesbtn = document.getElementById("privesbtn");

let nextbtn = document.getElementById("nextbtn");

let div = document.getElementById("div1");



//Main 12 Saga's// 

let images = ["East Blue Saga.jpg", "Alabasta Saga.jpg", "Sky Island Saga.jpg", "Water 7 Saga.jpg", "Thriller Bark Saga.jpg", "Summit War Saga.jpg", "Fish-Man Island Saga.jpg", "Dressrosa Saga.jpg", "Whole Cake Island Saga.jpg", "wano.jpg", "egghead saga.jpg"];
let currentIndex = 0;

// Create image only once
let img = document.createElement("img");
img.style.width = "700px";
img.style.height = "700px";
img.src = images[currentIndex];
div.appendChild(img);


// Previous button
privesbtn.addEventListener("click", () => {

    currentIndex--;

    // Circular using while
    while (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    img.src = images[currentIndex];
});


// Next button
nextbtn.addEventListener("click", () => {

    currentIndex++;

    // Circular using while
    while (currentIndex >= images.length) {
        currentIndex = 0;
    }

    img.src = images[currentIndex];
});



//Section Main Importent Character in One piece 
let character = document.getElementById("character");

let characterimg = [
"Dragon.jpg",
"Garp.jpg",
"robin.jpg",
"shanks.jpg",
"vive.jpg",
"Aokiji (Kuzan).jpg",
"Bartholomew Kuma.jpg",
"Boa Hancock.jpg",
"Brook – Musician.jpg",
"Charlotte Linlin (Big Mom).jpg",
"Coby.jpg",
"Crocodile.jpg",
"Donquixote Doflamingo.jpg",
"Dracule Mihawk.jpg",
"Edward Newgate (Whitebeard).jpg",
"Emporio Ivankov.jpg",
"Franky – Shipwright.jpg",
"Imu.jpg",
"Jinbe – Helmsman.jpg",
"Kaido.jpg",
"Kizaru (Borsalino).jpg",
"Marshall D. Teach (Blackbeard).jpg",
"Portgas D. Ace.jpg",
"Sabo.jpg",
"Sakazuki (Akainu).jpg",
"Sanji.jpg",
"Silvers Rayleigh.jpg",
"Tony Tony Chopper – Doctor.jpg",
"Trafalgar D. Water Law.jpg",
"Smoker.jpg"
];

let count = 0;

// Create image only once
let imgchar = document.createElement("img");
imgchar.style.width = "400px";
imgchar.style.height = "400px";
imgchar.style.borderRadius = "50%";
imgchar.style.objectFit = "cover";

imgchar.src = characterimg[count];
character.appendChild(imgchar);


// Change image every 1 second
setInterval(function () {

    count++;

    // Circular using while loop
    while (count >= characterimg.length) {
        count = 0;
    }

    imgchar.src = characterimg[count];

}, 1000);


let nameofcharacter = document.getElementById("nameofcharacter");

let characterName = [
"Monkey D. Dragon",
"Monkey D. Garp",
"Nico Robin",
"Shanks",
"Vive",
"Aokiji (Kuzan)",
"Bartholomew Kuma",
"Boa Hancock",
"Brook – Musician",
"Charlotte Linlin (Big Mom)",
"Coby",
"Crocodile",
"Donquixote Doflamingo",
"Dracule Mihawk",
"Edward Newgate (Whitebeard)",
"Emporio Ivankov",
"Franky – Shipwright",
"Imu",
"Jinbe – Helmsman",
"Kaido",
"Kizaru (Borsalino)",
"Marshall D. Teach (Blackbeard)",
"Portgas D. Ace",
"Sabo",
"Sakazuki (Akainu)",
"Sanji",
"Silvers Rayleigh",
"Tony Tony Chopper – Doctor",
"Trafalgar D. Water Law",
"Smoker"
];

let namecount = 0;

nameofcharacter.textContent = characterName[namecount];

setInterval(function () {

    namecount++;

    while (namecount >= characterName.length) {
        namecount = 0;
    }

    nameofcharacter.textContent = characterName[namecount];

}, 1000);




let allmangasaga = function () {
    

let divmanga = document.getElementById("manga");

let mangasaga = [
    { name: "East Blue Saga", img: "East Blue Saga.jpg",page: "eastbluesaga.html"},
    { name: "Alabasta Saga", img: "Alabasta Saga.jpg" , page:"Alabasta Saga.html"},
    { name: "Sky Island Saga", img: "Sky Island Saga.jpg" ,page:"Sky Island Saga.html"},
    { name: "Water 7 Saga", img: "Water 7 Saga.jpg" ,page:"Water 7 Saga.html"},
    { name: "Thriller Bark Saga", img: "Thriller Bark Saga.jpg",page:"Thrilker bark Saga.html" },
    { name: "Summit War Saga", img: "Summit War Saga.jpg",page:"Summit War Saga.html" },
    { name: "Fish-Man Island Saga", img: "Fish-Man Island Saga.jpg" ,page:"Fish-Man Island Saga.html"},
    { name: "Dressrosa Saga", img: "Dressrosa Saga.jpg" ,page:"Dressrosa Saga.html"},
    { name: "Whole Cake Island Saga", img: "Whole Cake Island Saga.jpg" ,page:"Whole Cake Island Saga.html"},
    { name: "Wano Saga", img: "wano.jpg" ,page:"Wano Saga.html" },
    { name: "Egghead Saga", img: "Egghead Saga.jpg",page:"Egghead Saga.html" },
    {name:"Elbaf Saga",img:"Volume_111.webp",page:"ElbafSaga.html"}
];

for (let saga of mangasaga) {

    // Create main card div
    let card = document.createElement("div");
    card.classList.add("saga-card");

    // Create image
    let img = document.createElement("img");
    img.src = saga.img;
    img.classList.add("saga-img");

    // Create title
    let h2 = document.createElement("h2");
    h2.textContent = saga.name;

    // Create button
    let button = document.createElement("button");
    button.textContent = "View Saga";

    button.onclick = function () {
       window.location.href=saga.page;
     
    };

    // Append elements
    card.appendChild(img);
    card.appendChild(h2);
    card.appendChild(button);

    divmanga.appendChild(card);
}

}
allmangasaga();











// Section for wanted posters
let wantedposters = function () {
let poster = document.getElementById("posters");
let posterimg = [
    { img: "Brook.jpg", name: "Brook" },
    { img: "Buggy.jpg", name: "Buggy" },
    { img: "Chopper.jpg", name: "Tony Tony Chopper" },
    { img: "Corazon.jpg", name: "Corazon" },
    { img: "Doflamingo.jpg", name: "Donquixote Doflamingo" },
    { img: "franky.jpg", name: "Franky" },
    { img: "god usopp.jpg", name: "God Usopp" },
    { img: "GOD.Enel.jpg", name: "Enel" },
    { img: "Gol D.Ace.jpg", name: "Portgas D. Ace" },
    { img: "Gol.D Roger.jpg", name: "Gol D. Roger" },
    { img: "Jinbe.jpg", name: "Jinbe" },
    { img: "Kaido.jpg", name: "Kaido" },
    { img: "luffy.jpg", name: "Monkey D. Luffy" },
    { img: "Marco.jpg", name: "Marco" },
    { img: "Mihawk.jpg", name: "Dracule Mihawk" },
    { img: "Money .D Fragon.jpg", name: "Monkey D. Dragon" },
    { img: "Nami.jpg", name: "Nami" },
    { img: "Nico Robin.jpg", name: "Nico Robin" },
    { img: "Oden.jpg", name: "Kozuki Oden" },
    { img: "Ryuma.jpg", name: "Shimotsuki Ryuma" },
    { img: "Sanji.jpg", name: "Sanji" },
    { img: "Shanks.jpg", name: "Shanks" },
    { img: "sobo.jpg", name: "Sabo" },
    { img: "trafalgar D Law.jpg", name: "Trafalgar D. Law" },
    { img: "white.jpg", name: "Whitebeard" },
    { img: "ZRoronoa Zoro.jpg", name: "Roronoa Zoro" }
];


    let divposter = document.createElement("div");
    divposter.id = "divposter";   // IMPORTANT
    poster.appendChild(divposter);

    for (let item of posterimg) {

        // Create card
        let card = document.createElement("div");
        card.classList.add("poster-card");

        // Image
        let img = document.createElement("img");
        img.classList.add("poster-img");
        img.src = item.img;

        // Name
        let h1 = document.createElement("h3");
        h1.textContent = item.name;

        // Button
        let button = document.createElement("button");
        button.textContent = "View Poster";
     button.onclick = function () {
    localStorage.setItem("selectedPoster", JSON.stringify([item]));
    window.location.href = "poster.html";
};


        // Append to card
        card.appendChild(img);
        card.appendChild(h1);
        card.appendChild(button);

        // Append card to container
        divposter.appendChild(card);
    }
}

wantedposters();

























































let search = document.getElementById("search");
let resultsContainer = document.getElementById("searchResults");

// Combine both data
let allData = [
     { name: "East Blue Saga", img: "East Blue Saga.jpg",page: "eastbluesaga.html"},
    { name: "Alabasta Saga", img: "Alabasta Saga.jpg" , page:"Alabasta Saga.html"},
    { name: "Sky Island Saga", img: "Sky Island Saga.jpg" ,page:"Sky Island Saga.html"},
    { name: "Water 7 Saga", img: "Water 7 Saga.jpg" ,page:"Water 7 Saga.html"},
    { name: "Thriller Bark Saga", img: "Thriller Bark Saga.jpg",page:"Thrilker bark Saga.html" },
    { name: "Summit War Saga", img: "Summit War Saga.jpg",page:"Summit War Saga.html" },
    { name: "Fish-Man Island Saga", img: "Fish-Man Island Saga.jpg" ,page:"Fish-Man Island Saga.html"},
    { name: "Dressrosa Saga", img: "Dressrosa Saga.jpg" ,page:"Dressrosa Saga.html"},
    { name: "Whole Cake Island Saga", img: "Whole Cake Island Saga.jpg" ,page:"Whole Cake Island Saga.html"},
    { name: "Wano Saga", img: "wano.jpg" ,page:"Wano Saga.html" },
    { name: "Egghead Saga", img: "Egghead Saga.jpg",page:"Egghead Saga.html" },
    {name:"Elbaf Saga",img:"Volume_111.webp",page:"ElbafSaga.html"},

     { img: "Brook.jpg", name: "Brook" },
    { img: "Buggy.jpg", name: "Buggy" },
    { img: "Chopper.jpg", name: "Tony Tony Chopper" },
    { img: "Corazon.jpg", name: "Corazon" },
    { img: "Doflamingo.jpg", name: "Donquixote Doflamingo" },
    { img: "franky.jpg", name: "Franky" },
    { img: "god usopp.jpg", name: "God Usopp" },
    { img: "GOD.Enel.jpg", name: "Enel" },
    { img: "Gol D.Ace.jpg", name: "Portgas D. Ace" },
    { img: "Gol.D Roger.jpg", name: "Gol D. Roger" },
    { img: "Jinbe.jpg", name: "Jinbe" },
    { img: "Kaido.jpg", name: "Kaido" },
    { img: "luffy.jpg", name: "Monkey D. Luffy" },
    { img: "Marco.jpg", name: "Marco" },
    { img: "Mihawk.jpg", name: "Dracule Mihawk" },
    { img: "Money .D Fragon.jpg", name: "Monkey D. Dragon" },
    { img: "Nami.jpg", name: "Nami" },
    { img: "Nico Robin.jpg", name: "Nico Robin" },
    { img: "Oden.jpg", name: "Kozuki Oden" },
    { img: "Ryuma.jpg", name: "Shimotsuki Ryuma" },
    { img: "Sanji.jpg", name: "Sanji" },
    { img: "Shanks.jpg", name: "Shanks" },
    { img: "sobo.jpg", name: "Sabo" },
    { img: "trafalgar D Law.jpg", name: "Trafalgar D. Law" },
    { img: "white.jpg", name: "Whitebeard" },
    { img: "ZRoronoa Zoro.jpg", name: "Roronoa Zoro" }
];

search.addEventListener("keyup", function (e) {

    let value = e.target.value.toLowerCase();
    resultsContainer.innerHTML = "";

    if (value === "") {
        resultsContainer.style.display = "none";
        return;
    }

    let filtered = allData.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    if (filtered.length === 0) {
        resultsContainer.innerHTML = "<h2>No Result Found</h2>";
        resultsContainer.style.display = "block";
        return;
    }

    resultsContainer.style.display = "block";

    filtered.forEach(item => {

        let card = document.createElement("div");
        card.classList.add("search-card");

        let img = document.createElement("img");
        img.src = item.img;
        img.classList.add("search-img");

        let name = document.createElement("h3");
        name.textContent = item.name;

        card.appendChild(img);
        card.appendChild(name);

        card.onclick=function(){
            if(item.type==="saga"){
                window.location.href = item.name.toLowerCase().replace(/\s/g, "") + ".html";
            } else if(item.type==="poster"){
                localStorage.setItem("selectedPoster", JSON.stringify([item]));
                window.location.href = "poster.html";

            }
        }

        resultsContainer.appendChild(card);
    });
});
