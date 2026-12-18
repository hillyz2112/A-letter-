
const envelope = document.getElementById("envelope");
const button = document.getElementById("openButton");
const letterContent = document.getElementById("letterContent");

function openLetter() {

    envelope.classList.add("open");

    button.textContent = "Your letter is open ♡";

    letterContent.classList.add("show");

    letterContent.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

button.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);
