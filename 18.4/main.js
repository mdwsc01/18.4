const outputTextarea = document.getElementById("output");
const keyboard = document.getElementById("keyboard");

keyboard.addEventListener("click", function (event) {
  const target = event.target;

  if (!target.matches("button")) return;

  if (target.id === "btn-delete") {
    const currentText = outputTextarea.value;
    outputTextarea.value = currentText.slice(0, -1);
  } else {
    outputTextarea.value += target.textContent;
  }

  outputTextarea.focus();
});
