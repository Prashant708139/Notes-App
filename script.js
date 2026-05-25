const notesContainer = document.querySelector(".notes-container");
const addNoteBtn = document.querySelector(".add-note");

function updateStorage() {
  localStorage.setItem("notes", notesContainer.innerHTML);
}

function showNotes() {
  notesContainer.innerHTML = localStorage.getItem("notes") || "";
}

showNotes();

addNoteBtn.addEventListener("click", () => {
  const inputBox = document.createElement("p");
  const img = document.createElement("img");

  inputBox.className = "input-box";
  inputBox.setAttribute("contenteditable", "true");

  img.src = "images/delete.png";
  img.className = "delete-note";

  inputBox.appendChild(img);

  notesContainer.appendChild(inputBox);

  updateStorage();
});

notesContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    e.target.parentElement.remove();
    updateStorage();
  }
});

notesContainer.addEventListener("keyup", () => {
  updateStorage();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.execCommand("insertLineBreak");
    event.preventDefault();
  }
});

/*

const notesContainer = document.querySelector(".notes-container");

-> notes-container ko select kiya h jaha sare notes add honge.



const addNoteBtn = document.querySelector(".add-note");

-> Add Notes button ko select kiya h.



function updateStorage() {

-> ek function banaya jo localStorage update karega.



localStorage.setItem("notes", notesContainer.innerHTML);

-> notes-container ka pura HTML localStorage me save kar diya.



}

-> function close.



function showNotes() {

-> saved notes ko screen pe show karne ke liye function banaya.



notesContainer.innerHTML = localStorage.getItem("notes") || "";

-> localStorage se notes nikale aur notesContainer me daal diye.
-> agar kuch save nahi h to empty string show hogi.



}

-> function close.



showNotes();

-> page load hote hi saved notes show ho jayenge.



addNoteBtn.addEventListener("click", () => {

-> Add Notes button pe click event lagaya.



const inputBox = document.createElement("p");

-> ek नया p tag create kiya note likhne ke liye.



const img = document.createElement("img");

-> delete icon ke liye img tag create kiya.



inputBox.className = "input-box";

-> p tag ko input-box class di.



inputBox.setAttribute("contenteditable", "true");

-> p tag editable bana diya taki user usme likh sake.



img.src = "images/delete.png";

-> delete image ka path diya.



img.className = "delete-note";

-> image ko delete-note class di styling ke liye.



inputBox.appendChild(img);

-> image ko input-box ke andar add kiya.



notesContainer.appendChild(inputBox);

-> pura input-box notesContainer ke andar add kiya.



updateStorage();

-> new note create hote hi localStorage update ho gaya.



});

-> click event close.



notesContainer.addEventListener("click", (e) => {

-> notesContainer pe click event lagaya.



if (e.target.tagName === "IMG") {

-> agar click image pe hua h to ye condition chalegi.



e.target.parentElement.remove();

-> image ke parent yani pura note delete ho jayega.



updateStorage();

-> delete hone ke baad localStorage update ho jayega.



}

-> if close.



});

-> click event close.



notesContainer.addEventListener("keyup", () => {

-> user jab typing karega tab ye event chalega.



updateStorage();

-> har typing ke baad data localStorage me save hota rahega.



});

-> keyup event close.



document.addEventListener("keydown", (event) => {

-> keyboard key press detect karne ke liye event lagaya.



if (event.key === "Enter") {

-> agar Enter key press hui to ye condition chalegi.



document.execCommand("insertLineBreak");

-> Enter dabane pe new line create karega.



event.preventDefault();

-> default behavior rok diya taki extra p/div create na ho.



}

-> if close.



});

-> keydown event close.

*/
