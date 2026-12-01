const WORDLE_GET_API = "https://words.dev-apis.com/word-of-the-day"
const WORDLE_POST_API = "https://words.dev-apis.com/validate-word"

let words = [];
let correctWord;
let gameOver = false;

async function checkIfValid(word) {
  const response = await fetch(WORDLE_POST_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ word }),
  })

  if (!response.ok) {
    throw new Error(`Word validation failed: ${response.status}`);
  }

  const data = await response.json();
  return data.validWord;
}
async function getCorrectWord() {
  const promise = await fetch(WORDLE_GET_API);
  const data = await promise.json();
  return data.word;
}

// learning note:
// `.then(...)` runs this function after `getCorrectWord()` finishes. The returned word is passed in as `correctWord`.
getCorrectWord().then((word) => {
  correctWord = word;

});



const guessRowCheck = (array) => {
  if (array.length >= 6) {
    return "A guess cannot be added; the maximum is 6 guesses.";
  }
  return true;
}

const endGame = (message) => {
  gameOver = true;
  document.querySelector(".tester-input").disabled = true;
  document.querySelector("form button").disabled = true;
  alert(message);
}

// this one is going to check if the word is right or has some correct letters
const wordCheck = (word, answer) => {
  const characters = word.toLowerCase().split('');
  const results = [];

  for (const character of characters) {
    results.push(answer.toLowerCase().includes(character));
  }

  return results;
}

document
  .querySelector(".tester-input")
  .addEventListener("input", function (event) {
    event.currentTarget.value = event.currentTarget.value.replace(/[^a-z]/gi, "");
  });

document.querySelector("form").addEventListener("submit", async function (event) {
  event.preventDefault();
  if (gameOver) return;

  const input = document.querySelector(".tester-input").value;
  if (!input) return;
  if (input.length !== 5) {
    console.log("Your guess must be exactly 5 letters long!");
    return;
  }

  const valid = await checkIfValid(input);

  if (!valid) {
    alert("Please enter a valid word.");
    return;
  }

  const checker = guessRowCheck(words);

  if (checker !== true) {
    console.log(checker);
    return;
  }

  if (!correctWord) {
    console.log("The answer is still loading. Please try again.");
    return;
  }

  const results = wordCheck(input, correctWord);
  
  words.push(input);
  document.querySelector(".tester-input").value = "";
  
  const rowOfGuess = words.length - 1;
  const rows = document.querySelectorAll(".board-row")
  const row = rows[rowOfGuess];
  const tiles = row.querySelectorAll(".tile");

  for (let i = 0; i < input.length; i++) {
    tiles[i].textContent = input[i];

    if (!results[i]) {
      tiles[i].classList.add("absent");
    } else if (input[i].toLowerCase() === correctWord[i].toLowerCase()) {
      tiles[i].classList.add("correct");
    } else {
      tiles[i].classList.add("present");
    }
  }

  if (input.toLowerCase() === correctWord.toLowerCase()) {
    endGame("You won!");
  } else if (words.length === 6) {
    endGame(`You lost, the correct word was "${correctWord}".`);
  }

  // something for debugging
  console.log(checker);
  console.log(`guess: ${rowOfGuess}`)
  console.log(correctWord)
})

