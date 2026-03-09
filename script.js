const student = { name: "Аліна", age: 20, gender: "female" };
const { name: studentName, age: studentAge, gender: studentGender } = student;
console.log(studentName, studentAge, studentGender);

const car = { engine: { cylinders: 4, horsepower: 150 } };
const { engine: { cylinders: engineCylinders, horsepower: engineHorsepower } } = car;
console.log(engineCylinders, engineHorsepower);

const book = { title: "Kobzar", author: "Shevchenko" };
const { title: bookTitle, author: bookAuthor } = book;
console.log(bookTitle, bookAuthor);


const numbers = [1, 2, 3];
const [firstNumber, secondNumber, thirdNumber] = numbers;
console.log(firstNumber, secondNumber, thirdNumber);

const fruits = ["apple", "orange", "banana"];
const [firstFruit, ...restFruits] = fruits;
console.log(firstFruit, restFruits);

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combinedArray = [...arr1, ...arr2];
console.log(combinedArray);


function capitalizeWords(str) {
  return str.split(" ").map(function(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(" ");
}

console.log(capitalizeWords("i like java script"));


function toCamelCase(str) {
  return str.split("-").map(function(word, index) {
    if (index === 0) return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join("");
}

console.log(toCamelCase("font-size"));
console.log(toCamelCase("background-color"));
console.log(toCamelCase("text-align"));


function pad(num) {
  return num < 10 ? "0" + num : String(num);
}

function updateCountdown() {
  const now = new Date();
  const nextYear = new Date(now.getFullYear() + 1, 0, 1);
  const diff = nextYear - now;

  const countdownDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const countdownHours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const countdownMinutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const countdownSeconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = pad(countdownDays);
  document.getElementById("hours").textContent = pad(countdownHours);
  document.getElementById("minutes").textContent = pad(countdownMinutes);
  document.getElementById("seconds").textContent = pad(countdownSeconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);
