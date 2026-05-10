// Task 1 adding and removing
let fruits = ["apple", "banana", "cherry"];

fruits.push("orange");     // add to end
fruits.shift();            // remove first element
fruits.unshift("grape");   // add to beginning
console.log("fruits log ");
console.log(fruits);

// Task 2 querry and access
let colors = ["red", "blue", "green", "blue", "yellow"];

let includesResult = colors.includes("blue");
let firstIndex = colors.indexOf("blue");
let lastIndex = colors.lastIndexOf("blue");

let result = [includesResult, firstIndex, lastIndex];
console.log("result log");
console.log(result);

// Task 3 combining arrays
let teamA = ["Alice", "Bob"];
let teamB = ["Charlie", "Diana"];

let allTeams = teamA.concat(teamB);
allTeams.push("Eve");

console.log("combined array");
console.log(allTeams);

// Task 4 Extracting and splitting
let numbers = [10, 20, 30, 40, 50];

let middleNumbers = numbers.slice(1, 3);

numbers.splice(3, 2, 60, 70);

console.log("middleNumbers");
console.log(middleNumbers);
console.log("numbers log");
console.log(numbers);

// Task 5 Sorting and reversing
let scores = [85, 70, 95, 60, 75];

scores.sort();
scores.reverse();
console.log("after sort and reverse");
console.log(scores);
