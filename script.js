
function changeBackground() {
    document.body.style.backgroundColor = "#ffc0cb";
}

function addStyle() {
    let heading = document.getElementById("heading");

    heading.style.color = "red";
    heading.style.fontSize = "35px";
    heading.style.textDecoration = "underline";
}

function addParagraph() {
    let para = document.createElement("p");

    para.textContent =
        "Learning JavaScript is amazing! DOM manipulation helps us create interactive, beautiful and dynamic websites.";

    para.style.color = "#7b2cbf";
    para.style.fontSize = "20px";
    para.style.fontWeight = "bold";
    para.style.backgroundColor = "#fce7f3";
    para.style.padding = "15px";
    para.style.borderRadius = "10px";

    document.querySelector(".container").appendChild(para);
}
