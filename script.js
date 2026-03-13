// console.log("Hello World");


// Print 5 Star

// for(let i = 1; i < 5; i++) {
//     console.log("*");
// }

//Print Star Partern 

// for(let i = 1; i <= 5; i++) {
//     console.log("*".repeat(i));
// }

// Print revers start partern

// for(let i = 5; i >= 1; i--) {
//     console.log("*".repeat(i));
// }

// Print number partern

// for(let i = 1; i <= 5; i++) {
//     let row = "";

//     for(let j = 1; j <= i; j++) {
//         row = row + j;
//     }
//     console.log(row);
// }

// Print Factorial 1 to 10

// for(let n = 1; n <= 10; n++) {
//     let fact = 1;

//     for(let i = 1; i <= n; i++) {
//         fact = fact * i;
//     }
//     console.log(fact);
// }

// print Palindrome NUmber Check

// let num = 121;
// let original = num;
// let reverse = 0;

// while(num > 0) {
//     let digit = num % 10;
//     reverse = reverse * 10 + digit;
//     num = Math.floor(num / 10);
// }

// if(original === reverse) {
//     console.log("Palindrome");
// }else{
//     console.log("not Palindrome");
// }


// Print Fiboncci serice

// let a = 0;
// let b = 1;

// for(let i = 1; i <= 10; i++) {
//     console.log(a);

//     let next = a + b;
//     a = b;
//     b = next;
// }

// Print to check prime Number

// let num = 3;
// let isPrime = true;

// for(let i = 2; i < num; i++) {
//     if(num % i === 0) {
//         isPrime = false;
//     }
// }
// if(isPrime) {
//     console.log("Prime");
// }else{
//     console.log("Not Prime");
// }

// let str ="HelloCoders";

// for(let i = 0; i < str.length; i++) {
//     console.log(str[i]);
// }

// reverse string print

// let str ="HelloCoders";
// let reverse = "";

// for(let i = str.length -1; i >= 0; i--) {
//     reverse += str[i];
// }

// console.log(reverse);


// Array Me Sabse lambi string find karni hai

// let arr = ["cat", "elephant", "dog", "tiger"];
// let longest = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i].length > longest.length) {
//     longest = arr[i];
//   }
// }

// console.log(longest);


// Print vowels in charcrator 

// let str = "helloCoders";
// let count = 0;

// for(let i = 0; i < str.length;  i++)  {
//     let ch = str[i];

//     if(ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
//         count++;
//     }
// }
// console.log(count);


// Print Array Ke Number ka Product

let arr = [2,3,4,];
let product = 1;

for(let i = 0; i < arr.length; i++) {
    product = product * arr[i];
}
console.log(product);