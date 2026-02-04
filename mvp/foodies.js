let recipes = JSON.parse(localStorage.getItem("recipes")) || [
{ author: "Marie Dupont", title: "Pâtes au pesto", desc: "Rapide 🍝", time: "15 min" , Image : "pesto.jpeg"  },
{ author: "Thomas Leroy", title: "Bowl avocat", desc: "Healthy 🥗", time: "20 min", Image : "avocat.png" },
{ author: "Bastien Lecompte", title: "Gaufre", desc: "pour les gourmants 🧇", time: "10 min", Image : "gauffre.jpeg" },
{ author: "idriss Abdlaoui", title: "Tajine", desc: "Copieux 🥗", time: "30 min", Image : "https://img.cuisineaz.com/660x495/2025/02/25/i204064-tajine-marocain-aux-pruneaux.jpg" },
{ author: "Ethan Salah", title: "Tasty Crousty", desc: "delicieux 🥗", time: "35 min", Image : "https://www.kerbleu.fr/wp-content/uploads/2026/01/Tasty-crousty-_-la-recette-maison-ultra-croustillante-riz-poulet-pane-et-sauce-cremeuse.webp" },
];
let imageData = "";

function save() {
  localStorage.setItem("recipes", JSON.stringify(recipes));
}

function afficherRecettes() {
  const listeRecettes = document.getElementById("recipe-list");
  if (!listeRecettes) return;

  listeRecettes.innerHTML = "";

  recipes.forEach(function (recette) {

    if (recette.likes === undefined) {
      recette.likes = 0;
    }

    if (recette.liked === undefined) {
      recette.liked = false;
    }

 
    const carte = document.createElement("div");
    carte.className = "card";

   
    let iconeLike = "heart-outline";
    if (recette.liked === true) {
      iconeLike = "heart";
    }

    carte.innerHTML =
      '<div class="author">' + recette.author + '</div>' +
      '<div class="title">' + recette.title + '</div>' +
      '<div>' + recette.desc + '</div>' +
      '<div class="time">⏱ ' + recette.time + '</div>' +
      '<img src="' + (recette.image || recette.Image) + '" class="recipe-img">' +
      '<div class="actions">' +
        '<button class="like-button">' +
          '<ion-icon name="' + iconeLike + '"></ion-icon>' +
          '<span>' + recette.likes + '</span>' +
        '</button>' +
      '</div>';

    listeRecettes.appendChild(carte);

    const boutonLike = carte.querySelector(".like-button");
    const icone = boutonLike.querySelector("ion-icon");
    const compteur = boutonLike.querySelector("span");

    boutonLike.addEventListener("click", function () {

      if (recette.liked === false) {  const compteur = boutonLike.querySelector("span");
        recette.liked = true;
        recette.likes = recette.likes + 1;
        icone.setAttribute("name", "heart");
      } else {
        recette.liked = false;
        recette.likes = recette.likes - 1;
        icone.setAttribute("name", "heart-outline");
      }

      compteur.textContent = recette.likes;
      save();
    });
  });
}



function ajouterRecette() {
  
  const titre = document.getElementById("title").value;
  const description = document.getElementById("desc").value;
  const temps = document.getElementById("time").value;

  
  if (titre.trim() === "") {
    alert("Tu dois mettre un titre ");
    return;
  }
   


  const nouvelleRecette = {
    author: "Moi",
    title: titre,
    desc: description,
    time: temps,
    image: imageData,
    likes: 0
  };


  recipes.unshift(nouvelleRecette);


  save();

  window.location.href = "home.html";
  alert("Post Publier");
}



const imageInput = document.getElementById("image");
const preview = document.getElementById("preview");

if (imageInput) {
  imageInput.addEventListener("change", () => {
    const fichier = imageInput.files[0];
    if (!fichier) return;

    const reader = new FileReader();
    reader.onload = () => {
      imageData = reader.result;
      preview.src = imageData;
      preview.style.display = "block";
    };
    reader.readAsDataURL(fichier);
  });
}





afficherRecettes();
