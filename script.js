
let words = [];

const guessRowCheck = (array) => {
  if (array.length >= 6) {
    return "A guess cannot be added; the maximum is 6 guesses.";
  }
  return true;
}

const wordCheck = (word) => {
  const characters = word.split('')
  
  console.log(characters)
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

  const checker = guessRowCheck(words);
  if (checker !== true) {
    console.log(checker);
    return;
  }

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
  console.log(checker);
  console.log(`guess: ${rowOfGuess}`)
})

