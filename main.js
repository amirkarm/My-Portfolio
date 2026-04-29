// Drop Down List
let listIcon = document.getElementById("listIcon");
let links = document.getElementById("links");
let dropDown = document.getElementById("dropDown");

listIcon.onclick = function () {
    links.classList.toggle("display-flex");
    dropDown.style.display === "none" ? dropDown.style.display = "block" : dropDown.style.display = "none";
};





// Header Appears When Scroll Down To About Me Section
let aboutMeElement = document.getElementById("aboutMe");
let headerElement = document.getElementById("header");

function addClassWhenClientTopRectBelow0() {
    if (aboutMeElement.getBoundingClientRect().top <= 0) {
        headerElement.classList.add("fixed-header")
    } else {
        headerElement.classList.remove("fixed-header");
    };
};
window.addEventListener("load", addClassWhenClientTopRectBelow0);
window.addEventListener("scroll", addClassWhenClientTopRectBelow0);





// Letters Left On Textarea Element
let textareaMessage = document.getElementById("userMessage");
let lettersElement = document.getElementById("lettersElement");

textareaMessage.addEventListener("keyup", function () {
    textareaMessage.value.split("").length === 0 ? lettersElement.innerHTML = "" : 
    lettersElement.innerHTML = `Letters Left : <span>${500-textareaMessage.value.split("").length}</span>`;
});