//import sumar from "../sumador";

//const first = document.querySelector("#primer-numero");
const form = document.querySelector("#birthday-form");
const div = document.querySelector("#result-div");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  //const firstNumber = Number.parseInt(first.value);
  try {
    const res = await fetch("http://localhost:3000/greetings");
    const text = await res.text();

    div.innerHTML = "<p>" + text + "</p>";
  } catch (err) {
    console.error("Error llamando al backend:", err);
    div.innerHTML = "<p style='color:red'>Error al enviar greetings</p>";
  }
});
