const slides = document.getElementById('slides');
const totalSlides = document.querySelectorAll('.slide').length;
let index = 0;

function moveSlide() {
    index = (index + 1) % totalSlides;
    slides.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(moveSlide, 3000);

const recipes = document.querySelectorAll('.recipe');
for (let i = 0; i < recipes.length; i++) {
    const recipe = recipes[i];
    const parts = recipe.children;

    for (let j = 0; j < parts.length; j++) {
        if (parts[j].tagName !== 'IMG' && parts[j].tagName !== 'H3') {
            parts[j].style.display = 'none';
        }
    }

    recipe.onmouseenter = function () {
        for (let j = 0; j < parts.length; j++) {
            parts[j].style.display = 'block';
        }
    };

    recipe.onmouseleave = function () {
        for (let j = 0; j < parts.length; j++) {
            if (parts[j].tagName !== 'IMG' && parts[j].tagName !== 'H3') {
                parts[j].style.display = 'none';
            }
        }
    };
}