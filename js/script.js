const button = document.querySelector("#change-button");
const image = document.querySelector("#main-image");

const images = [
    "picture1.jpg",
    "picture2.jpg",
    "picture3.jpg",
    "picture4.jpg"
];

button.addEventListener("click", changeImage);

function changeImage() {
    const randomIndex = Math.floor(Math.random() * images.length);

    image.src = "images/" + images[randomIndex];
}