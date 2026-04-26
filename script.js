let pop = document.querySelector(".pop");
let submitButton = document.querySelector(".submit");
let okButton = document.querySelector(".ok");

let submit = () => {
    pop.classList.remove("hide");
}
let ok = () => {
    pop.classList.add("hide");
}
submitButton.addEventListener("click", submit);
okButton.addEventListener("click", ok);