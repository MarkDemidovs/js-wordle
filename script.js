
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
  
  const rowOfGuess = words.length - 1;
  const rows = document.querySelectorAll(".board-row")
  const row = rows[rowOfGuess];
  const tiles = row.querySelectorAll(".tile");

  for (let i = 0; i < input.length; i++) {
    tiles[i].textContent = input[i];
  }
  // something for debugging
  console.log(lengthCheck(words));
  console.log(`guess: ${rowOfGuess}`)
})

