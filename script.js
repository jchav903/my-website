function changeText() {
  document.getElementById("message").textContent = "You clicked the button!";
}

function checkName(event) {
  event.preventDefault();
  let name = document.getElementById("nameInput").value;

  if (name === "") {
    document.getElementById("result").textContent = "Please enter your name.";
  } else {
    document.getElementById("result").textContent = "Hello, " + name + "!";
  }
}

function changeColor() {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "lightblue"
      ? "white"
      : "lightblue";
}