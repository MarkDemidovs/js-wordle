
document
  .querySelector(".tester-input")
  .addEventListener("input", function (event) {
    event.currentTarget.value = event.currentTarget.value.replace(/[^a-z]/gi, "");
  });
// add a limit of 5 characters thank you