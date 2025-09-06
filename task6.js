//1
let sentence = "JS is fun and JS is powerful";
let count = sentence.split(" ").filter(word => word === "JS").length;

console.log(count);
//2
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("Hello"));
//3
let text = "I love JavaScript and JavaScript loves me";
let words = text.split(" ");
let countJS = words.filter(word => word === "JavaScript").length;
console.log(countJS);