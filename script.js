
// Contact Form

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you " + name + "! Your message has been received.");

    contactForm.reset();

});
alert("Welcome to my portfolio Website!");
const topButton = document.getElementById("back-to-top");

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});
const typingText = document.getElementById("typing-text");

const roles = [
    "Java Developer",
    "Web Developer",
    "Aspiring Software Engineer"
];

let roleIndex = 0;
let charIndex = 0;

function typeEffect() {

    if (charIndex < roles[roleIndex].length) {

        typingText.textContent += roles[roleIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(function() {

            typingText.textContent = "";
            charIndex = 0;

            roleIndex++;

            if (roleIndex >= roles.length) {
                roleIndex = 0;
            }

            typeEffect();

        }, 1500);
    }
}

typeEffect();