
let words = [];

const lengthCheck = (array) => {
  if (array.length > 6) {
    const element = array.pop();
    return "element " + element + " cannot be added, the word count is above 6."
  } 
  return array
}

document
  .querySelector(".tester-input")
  .addEventListener("input", function (event) {
    event.currentTarget.value = event.currentTarget.value.replace(/[^a-z]/gi, "");
  });

document.querySelector("form").addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.querySelector(".tester-input").value;
  if (!input) return;

  words.push(input);
  document.querySelector(".tester-input").value = "";
  
  console.log(lengthCheck(words));
})